import java.io.*;
import java.util.*;

interface Clock {
    int now();
}

interface Question {
    int check(String answer);
}

class ChoiceQuestion implements Question {
    private final String right;
    private final int marks, penalty;

    ChoiceQuestion(String right, int marks, int penalty) {
        this.right = right;
        this.marks = marks;
        this.penalty = penalty;
    }

    public int check(String answer) { return answer.equals(right) ? marks : -penalty; }
}

class RangeQuestion implements Question {
    private final int low, high, marks;

    RangeQuestion(int low, int high, int marks) {
        this.low = low;
        this.high = high;
        this.marks = marks;
    }

    public int check(String answer) {
        if (!answer.matches("[0-9]+")) return 0;
        int value = Integer.parseInt(answer);
        return low <= value && value <= high ? marks : 0;
    }
}

class Section {
    final String name;
    final int minutes;
    final List<String> ids = new ArrayList<>();

    Section(String name, int minutes) {
        this.name = name;
        this.minutes = minutes;
    }
}

/** One student's way through the sections. */
class Sitting {
    private final List<Section> sections;
    private int at = 0, began;
    final Map<String, String> answers = new HashMap<>();

    Sitting(List<Section> sections, int now) {
        this.sections = sections;
        this.began = now;
    }

    int began() { return began; }

    /** The open section, or null when finished. */
    Section section(int now) {
        while (at < sections.size() && now >= began + sections.get(at).minutes) began += sections.get(at++).minutes;
        return at < sections.size() ? sections.get(at) : null;
    }

    void leave(int now) {
        at++;
        began = now;
    }
}

class Exam {
    private final Clock clock;
    private final List<Section> sections = new ArrayList<>();
    private final Map<String, Question> questions = new HashMap<>();
    private final Map<String, Sitting> sittings = new TreeMap<>();

    Exam(Clock clock) { this.clock = clock; }

    private Section named(String name) {
        for (Section s : sections) if (s.name.equals(name)) return s;
        return null;
    }

    private Section sectionOf(String student) {
        Sitting sitting = sittings.get(student);
        return sitting == null ? null : sitting.section(clock.now());
    }

    boolean addSection(String name, int minutes) {
        if (!sittings.isEmpty() || named(name) != null) return false;
        return sections.add(new Section(name, minutes));
    }

    boolean addQuestion(String section, String id, Question question) {
        Section home = named(section);
        if (!sittings.isEmpty() || home == null || questions.containsKey(id)) return false;
        questions.put(id, question);
        return home.ids.add(id);
    }

    boolean start(String student) {
        if (sittings.containsKey(student) || sections.isEmpty()) return false;
        sittings.put(student, new Sitting(sections, clock.now()));
        return true;
    }

    boolean answer(String student, String id, String text) {
        Section section = sectionOf(student);
        if (section == null || !section.ids.contains(id)) return false;
        sittings.get(student).answers.put(id, text);
        return true;
    }

    boolean next(String student) {
        if (sectionOf(student) == null) return false;
        sittings.get(student).leave(clock.now());
        return true;
    }

    boolean replaceQuestion(String id, Question question) { return questions.replace(id, question) != null; }

    String openSection(String student) {
        if (!sittings.containsKey(student)) return "absent";
        Section section = sectionOf(student);
        return section == null ? "done" : section.name;
    }

    int minutesLeft(String student) {
        Section section = sectionOf(student);
        return section == null ? 0 : sittings.get(student).began() + section.minutes - clock.now();
    }

    private int marks(Map<String, String> answers, Section section) {
        int sum = 0;
        for (String id : section.ids) if (answers.containsKey(id)) sum += questions.get(id).check(answers.get(id));
        return Math.max(0, sum);
    }

    private int total(String student) {
        int sum = 0;
        for (Section s : sections) sum += marks(sittings.get(student).answers, s);
        return sum;
    }

    List<Integer> report(String student) {
        List<Integer> marks = new ArrayList<>();
        if (!openSection(student).equals("done")) return marks;
        for (Section s : sections) marks.add(marks(sittings.get(student).answers, s));
        marks.add(total(student));
        return marks;
    }

    List<String> ranking() {
        List<String> done = new ArrayList<>();
        for (String s : sittings.keySet()) if (sectionOf(s) == null) done.add(s);
        Map<String, Integer> totals = new HashMap<>();
        for (String s : done) totals.put(s, total(s));
        done.sort(Comparator.comparingInt((String s) -> -totals.get(s)).thenComparingInt(s -> sittings.get(s).began()));
        return done;
    }
}

// ---- The program around your classes. ----
class HandClock implements Clock {
    int minute = 0;

    public int now() { return minute; }
}

class Essay implements Question {
    private final int most;

    Essay(int most) { this.most = most; }

    public int check(String answer) { return Math.min(most, answer.length()); }
}

public class Main {
    static Question question(In in) throws IOException {
        return switch (in.next()) {
            case "choice" -> new ChoiceQuestion(in.next(), in.nextInt(), in.nextInt());
            case "range" -> new RangeQuestion(in.nextInt(), in.nextInt(), in.nextInt());
            default -> new Essay(in.nextInt());
        };
    }

    static String words(List<?> list) {
        StringBuilder line = new StringBuilder();
        for (Object each : list) line.append(line.length() == 0 ? "" : " ").append(each);
        return list.isEmpty() ? "-" : line.toString();
    }

    static String word(boolean ok) { return ok ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        HandClock clock = new HandClock();
        Map<String, Exam> exams = new HashMap<>();
        Exam e = new Exam(clock);
        exams.put("main", e);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("ranking")) {
                System.out.println(words(e.ranking()));
                continue;
            }
            String a = in.next();
            if (name.equals("exam")) {
                e = exams.computeIfAbsent(a, k -> new Exam(clock));
                continue;
            }
            if (name.equals("pass")) {
                clock.minute += Integer.parseInt(a);
                continue;
            }
            System.out.println(switch (name) {
                case "section" -> word(e.addSection(a, in.nextInt()));
                case "add" -> word(e.addQuestion(a, in.next(), question(in)));
                case "replace" -> word(e.replaceQuestion(a, question(in)));
                case "start" -> word(e.start(a));
                case "answer" -> word(e.answer(a, in.next(), in.next()));
                case "next" -> word(e.next(a));
                case "where" -> e.openSection(a) + " " + e.minutesLeft(a);
                default -> words(e.report(a));
            });
        }
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
