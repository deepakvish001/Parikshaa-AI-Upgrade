import java.io.*;
import java.util.*;

class Student {
    final String name;
    final int age;
    private final int maths, science;

    Student(String name, int maths, int science, int age) {
        this.name = name;
        this.maths = maths;
        this.science = science;
        this.age = age;
    }

    int marks(String subject) {
        return switch (subject) {
            case "maths" -> maths;
            case "science" -> science;
            default -> maths + science;
        };
    }
}

interface Rule {
    int compare(Student a, Student b);
}

class HigherMarks implements Rule {
    HigherMarks(String subject) {} // TODO

    public int compare(Student a, Student b) { return 0; }
}

class ByName implements Rule {
    public int compare(Student a, Student b) { return 0; }
}

class Reversed implements Rule {
    Reversed(Rule rule) {}

    public int compare(Student a, Student b) { return 0; }
}

class InOrder implements Rule {
    InOrder(List<Rule> rules) {}

    public int compare(Student a, Student b) { return 0; }
}

class MeritList {
    MeritList(Rule rule) {}

    void add(Student student) {}

    void setRule(Rule rule) {}

    List<String> names() { return new ArrayList<>(); }

    int rank(String name) { return 0; }
}

// ---- The program around your classes. ----
class Younger implements Rule {
    public int compare(Student a, Student b) { return a.age - b.age; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        MeritList merit = new MeritList(new InOrder(new ArrayList<>()));
        List<Rule> parts = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "add" -> merit.add(new Student(in.next(), in.nextInt(), in.nextInt(), in.nextInt()));
                case "marks" -> parts.add(new HigherMarks(in.next()));
                case "byname" -> parts.add(new ByName());
                case "younger" -> parts.add(new Younger());
                case "flip" -> parts.add(new Reversed(parts.remove(parts.size() - 1)));
                case "pack" -> {
                    Rule packed = new InOrder(parts);
                    parts = new ArrayList<>();
                    parts.add(packed);
                }
                case "clear" -> parts.clear();
                case "use" -> merit.setRule(new InOrder(parts));
                case "names" -> {
                    List<String> names = merit.names();
                    out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
                }
                default -> out.append(merit.rank(in.next())).append('\n');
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
