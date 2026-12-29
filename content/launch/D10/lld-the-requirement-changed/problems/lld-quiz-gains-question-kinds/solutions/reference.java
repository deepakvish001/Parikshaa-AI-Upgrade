import java.io.*;
import java.util.*;

interface Question {
    int pointsFor(String text);
}

class OneChoice implements Question {
    private final int marks;
    private final String right;

    OneChoice(int marks, String right) {
        this.marks = marks;
        this.right = right;
    }

    public int pointsFor(String text) { return text.equals(right) ? marks : 0; }
}

class NumberAnswer implements Question {
    private final int marks, low, high;

    NumberAnswer(int marks, int low, int high) {
        this.marks = marks;
        this.low = low;
        this.high = high;
    }

    public int pointsFor(String text) {
        if (!text.matches("[0-9]+")) return 0;
        int value = Integer.parseInt(text);
        return low <= value && value <= high ? marks : 0;
    }
}

class ManyChoice implements Question {
    private final int marks;
    private final Set<Character> right;

    ManyChoice(int marks, String right) {
        this.marks = marks;
        this.right = letters(right);
    }

    private static Set<Character> letters(String text) {
        Set<Character> out = new HashSet<>();
        for (char c : text.toCharArray()) out.add(c);
        return out;
    }

    public int pointsFor(String text) {
        Set<Character> chosen = letters(text);
        return right.containsAll(chosen) ? marks * chosen.size() / right.size() : 0;
    }
}

class Quiz {
    private final Map<String, Question> questions = new HashMap<>();
    private final Map<String, Integer> penalties = new HashMap<>();
    private final Map<String, Map<String, String>> answers = new HashMap<>(); // student -> id -> text

    boolean addQuestion(String id, Question question, int penalty) {
        if (questions.containsKey(id)) return false;
        questions.put(id, question);
        penalties.put(id, penalty);
        return true;
    }

    boolean replaceQuestion(String id, Question question) { return questions.replace(id, question) != null; }

    boolean answer(String student, String id, String text) {
        if (!questions.containsKey(id)) return false;
        answers.computeIfAbsent(student, s -> new HashMap<>()).put(id, text);
        return true;
    }

    boolean clear(String student, String id) {
        return answers.containsKey(student) && answers.get(student).remove(id) != null;
    }

    int score(String student) {
        int sum = 0;
        for (var e : answers.getOrDefault(student, Map.of()).entrySet()) sum += worth(e.getKey(), e.getValue());
        return sum;
    }

    List<String> ranking() {
        Map<String, Integer> scores = new TreeMap<>();
        for (String name : answers.keySet()) scores.put(name, score(name));
        List<String> names = new ArrayList<>(scores.keySet());
        names.sort((a, b) -> scores.get(b) - scores.get(a)); // stable: equal scores stay alphabetical
        return names;
    }

    private int worth(String id, String text) {
        int points = questions.get(id).pointsFor(text);
        return points > 0 ? points : -penalties.get(id);
    }
}

// ---- The program around your classes. ----
class LengthAnswer implements Question {
    private final int marks, size;

    LengthAnswer(int marks, int size) {
        this.marks = marks;
        this.size = size;
    }

    public int pointsFor(String text) { return text.length() == size ? marks : 0; }
}

public class Main {
    static Question question(In in) throws IOException {
        String kind = in.next();
        int marks = in.nextInt();
        return switch (kind) {
            case "one" -> new OneChoice(marks, in.next());
            case "number" -> new NumberAnswer(marks, in.nextInt(), in.nextInt());
            case "many" -> new ManyChoice(marks, in.next());
            default -> new LengthAnswer(marks, in.nextInt());
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Quiz quiz = new Quiz();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> quiz = new Quiz();
                case "add" -> {
                    String id = in.next();
                    int penalty = in.nextInt();
                    out.append(quiz.addQuestion(id, question(in), penalty) ? "yes\n" : "no\n");
                }
                case "replace" -> out.append(quiz.replaceQuestion(in.next(), question(in)) ? "yes\n" : "no\n");
                case "answer" -> out.append(quiz.answer(in.next(), in.next(), in.next()) ? "yes\n" : "no\n");
                case "clear" -> out.append(quiz.clear(in.next(), in.next()) ? "yes\n" : "no\n");
                case "score" -> out.append(quiz.score(in.next())).append('\n');
                default -> {
                    List<String> names = quiz.ranking();
                    out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
                }
            }
        }
        System.out.print(out);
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
