import java.io.*;
import java.util.*;

class Student {
    private final Map<String, Integer> facts;

    Student(int marks, int income, int distance) {
        facts = Map.of("marks", marks, "income", income, "distance", distance);
    }

    int get(String field) { return facts.get(field); }
}

interface Rule {
    boolean passes(Student student);
}

class AtLeast implements Rule {
    AtLeast(String field, int least) {} // TODO

    public boolean passes(Student student) { return false; }
}

class AllOf implements Rule {
    AllOf(List<Rule> rules) {}

    public boolean passes(Student student) { return false; }
}

class AnyOf implements Rule {
    AnyOf(List<Rule> rules) {}

    public boolean passes(Student student) { return false; }
}

class Not implements Rule {
    Not(Rule rule) {}

    public boolean passes(Student student) { return false; }
}

// ---- The program around your classes. ----
class Below implements Rule {
    private final String name, field;
    private final int limit;
    private final List<String> asked;

    Below(String name, String field, int limit, List<String> asked) {
        this.name = name;
        this.field = field;
        this.limit = limit;
        this.asked = asked;
    }

    public boolean passes(Student student) {
        asked.add(name);
        return student.get(field) < limit;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Student student = new Student(0, 0, 0);
        Map<String, Rule> rules = new HashMap<>();
        Map<String, List<Rule>> lists = new HashMap<>();
        List<String> asked = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next();
            if (word.equals("student")) {
                student = new Student(in.nextInt(), in.nextInt(), in.nextInt());
                continue;
            }
            String name = in.next();
            switch (word) {
                case "least" -> rules.put(name, new AtLeast(in.next(), in.nextInt()));
                case "below" -> rules.put(name, new Below(name, in.next(), in.nextInt(), asked));
                case "all", "any" -> {
                    List<Rule> parts = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) parts.add(rules.get(in.next()));
                    lists.put(name, parts);
                    rules.put(name, word.equals("all") ? new AllOf(parts) : new AnyOf(parts));
                }
                case "not" -> rules.put(name, new Not(rules.get(in.next())));
                case "more" -> lists.get(name).add(rules.get(in.next()));
                default -> {
                    asked.clear();
                    out.append(rules.get(name).passes(student) ? "yes " : "no ");
                    out.append(asked.isEmpty() ? "-" : String.join(" ", asked)).append('\n');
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
