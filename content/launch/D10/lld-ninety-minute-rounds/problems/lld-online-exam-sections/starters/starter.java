import java.io.*;
import java.util.*;

interface Clock {
    int now();
}

interface Question {
    int check(String answer);
}

class ChoiceQuestion implements Question {
    ChoiceQuestion(String right, int marks, int penalty) {} // TODO

    public int check(String answer) { return 0; }
}

class RangeQuestion implements Question {
    RangeQuestion(int low, int high, int marks) {}

    public int check(String answer) { return 0; }
}

class Exam {
    Exam(Clock clock) {}

    boolean addSection(String name, int minutes) { return false; }

    boolean addQuestion(String section, String id, Question question) { return false; }

    boolean start(String student) { return false; }

    boolean answer(String student, String id, String text) { return false; }

    boolean next(String student) { return false; }

    boolean replaceQuestion(String id, Question question) { return false; }

    String openSection(String student) { return ""; }

    int minutesLeft(String student) { return 0; }

    List<Integer> report(String student) { return new ArrayList<>(); }

    List<String> ranking() { return new ArrayList<>(); }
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
