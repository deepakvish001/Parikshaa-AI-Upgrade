import java.io.*;
import java.util.*;

class Parcel {
    private final Map<String, Integer> facts;

    Parcel(int weight, int length, int value) {
        facts = Map.of("weight", weight, "length", length, "value", value);
    }

    int get(String field) { return facts.get(field); }
}

interface Rule {
    List<String> reasons(Parcel parcel);
}

class AtMost implements Rule {
    AtMost(String field, int limit, String reason) {} // TODO

    public List<String> reasons(Parcel parcel) { return new ArrayList<>(); }
}

class Every implements Rule {
    Every(List<Rule> rules) {}

    public List<String> reasons(Parcel parcel) { return new ArrayList<>(); }
}

class OneOf implements Rule {
    OneOf(List<Rule> rules) {}

    public List<String> reasons(Parcel parcel) { return new ArrayList<>(); }
}

class Not implements Rule {
    Not(Rule rule, String reason) {}

    public List<String> reasons(Parcel parcel) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Notice implements Rule {
    final List<String> board = new ArrayList<>();

    public List<String> reasons(Parcel parcel) { return board; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Parcel parcel = new Parcel(0, 0, 0);
        Map<String, Rule> rules = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next();
            if (word.equals("parcel")) {
                parcel = new Parcel(in.nextInt(), in.nextInt(), in.nextInt());
                continue;
            }
            String name = in.next();
            switch (word) {
                case "most" -> rules.put(name, new AtMost(in.next(), in.nextInt(), in.next()));
                case "every", "oneof" -> {
                    List<Rule> parts = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) parts.add(rules.get(in.next()));
                    rules.put(name, word.equals("every") ? new Every(parts) : new OneOf(parts));
                }
                case "not" -> rules.put(name, new Not(rules.get(in.next()), in.next()));
                case "notice" -> rules.put(name, new Notice());
                case "put" -> ((Notice) rules.get(name)).board.add(in.next());
                case "wipe" -> ((Notice) rules.get(name)).board.clear();
                default -> {
                    List<String> answer = rules.get(name).reasons(parcel);
                    out.append(answer.isEmpty() ? "-" : String.join(" ", answer)).append('\n');
                    answer.clear();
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
