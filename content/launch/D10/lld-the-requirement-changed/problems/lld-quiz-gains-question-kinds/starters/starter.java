import java.io.*;
import java.util.*;

interface Question {
    int pointsFor(String text);
}

class OneChoice implements Question {
    final int marks;
    final String right;

    OneChoice(int marks, String right) {
        this.marks = marks;
        this.right = right;
    }

    public int pointsFor(String text) { return 0; } // TODO: the marking still sits in Quiz.mark
}

class NumberAnswer implements Question {
    final int marks, low, high;

    NumberAnswer(int marks, int low, int high) {
        this.marks = marks;
        this.low = low;
        this.high = high;
    }

    public int pointsFor(String text) { return 0; }
}

class ManyChoice implements Question {
    ManyChoice(int marks, String right) {} // new

    public int pointsFor(String text) { return 0; }
}

class Quiz {
    Map<String, Question> questions = new HashMap<>();
    Map<String, Map<String, Integer>> points = new HashMap<>(); // student -> id -> points of the last answer
    Map<String, Integer> totals = new HashMap<>(); // student -> running total

    boolean addQuestion(String id, Question question, int penalty) {
        if (questions.containsKey(id)) return false;
        questions.put(id, question); // new: the penalty
        return true;
    }

    boolean replaceQuestion(String id, Question question) { return false; } // new

    int mark(Question question, String text) {
        if (question instanceof OneChoice) {
            OneChoice one = (OneChoice) question;
            return text.equals(one.right) ? one.marks : 0;
        }
        if (question instanceof NumberAnswer) {
            NumberAnswer number = (NumberAnswer) question;
            if (!text.matches("[0-9]+")) return 0;
            int value = Integer.parseInt(text);
            return number.low <= value && value <= number.high ? number.marks : 0;
        }
        return 0;
    }

    boolean answer(String student, String id, String text) {
        if (!questions.containsKey(id)) return false;
        int got = mark(questions.get(id), text);
        if (!points.containsKey(student)) points.put(student, new HashMap<>());
        int before = points.get(student).getOrDefault(id, 0);
        totals.put(student, totals.getOrDefault(student, 0) - before + got);
        points.get(student).put(id, got);
        return true;
    }

    boolean clear(String student, String id) { return false; } // new

    int score(String student) { return totals.getOrDefault(student, 0); }

    List<String> ranking() {
        List<String> names = new ArrayList<>(totals.keySet());
        Collections.sort(names);
        names.sort((a, b) -> score(b) - score(a));
        return names;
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
