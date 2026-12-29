import java.io.*;
import java.util.*;

class RuleError extends RuntimeException {
    final int place;
    final String reason;

    RuleError(int place, String reason) {
        super(place + " " + reason);
        this.place = place;
        this.reason = reason;
    }
}

interface Helper {
    int inputs();

    long answer(List<Long> values);
}

interface Rule {
    long value(Map<String, Long> variables);
}

class RuleBook {
    void addHelper(String name, Helper helper) {} // TODO

    Rule read(String text) { throw new RuleError(1, "unexpected"); }
}

// ---- The program around your classes. ----
class Ready implements Helper {
    private final String kind;
    private long now = 0;

    Ready(String kind) { this.kind = kind; }

    public int inputs() { return List.of("tick", "twice", "max", "mid").indexOf(kind); }

    public long answer(List<Long> values) {
        List<Long> sorted = new ArrayList<>(values);
        Collections.sort(sorted);
        return switch (kind) {
            case "tick" -> ++now;
            case "twice" -> 2 * values.get(0);
            default -> sorted.get(1);
        };
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Map<String, RuleBook> books = Map.of("a", new RuleBook(), "b", new RuleBook());
        Map<String, Rule> rules = new HashMap<>();
        Map<String, Long> variables = new HashMap<>();
        for (int q = Integer.parseInt(input.readLine().trim()); q > 0; q--) {
            String row = input.readLine().trim();
            String[] a = row.split(" ");
            try {
                switch (a[0]) {
                    case "helper" -> books.get(a[1]).addHelper(a[2], new Ready(a[3]));
                    case "set" -> variables.put(a[1], Long.parseLong(a[2]));
                    case "drop" -> variables.remove(a[1]);
                    case "rule" -> {
                        rules.put(a[1], books.get(a[2]).read(row.split(" ", 4)[3]));
                        out.append("ok\n");
                    }
                    default -> {
                        Rule rule = rules.get(a[1]);
                        out.append(rule == null ? "none" : "" + rule.value(variables)).append('\n');
                    }
                }
            } catch (RuleError error) {
                out.append(error.place + " " + error.reason + "\n");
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
