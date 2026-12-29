import java.io.*;
import java.util.*;

interface Fare {
    int of(int km);
}

interface Parts {
    Fare get(String name);
}

interface Maker {
    Fare make(Parts parts);
}

interface Wrapper {
    Fare wrap(Fare inside);
}

class Wiring {
    void provide(String name, Maker maker) {} // TODO

    void wrap(String name, Wrapper wrapper) {}

    Wiring replace(String name, Maker maker) { return new Wiring(); }

    Fare build(String name) { return null; }
}

// ---- The program around your classes. ----
public class Main {
    private static int made = 0;

    static Maker counted(Maker maker) {
        return parts -> {
            made++;
            return maker.make(parts);
        };
    }

    static Fare total(Parts parts, List<String> needs) {
        List<Fare> fares = new ArrayList<>();
        for (String need : needs) fares.add(parts.get(need));
        return km -> {
            int sum = 0;
            for (Fare fare : fares) sum += fare.of(km);
            return sum;
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Wiring> wirings = new HashMap<>();
        wirings.put("main", new Wiring());
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            Wiring wiring = wirings.get(in.next());
            String copyName = command.equals("fake") ? in.next() : "";
            String part = in.next();
            int n = in.nextInt();
            switch (command) {
                case "rate" -> wiring.provide(part, counted(parts -> km -> n * km));
                case "sum" -> {
                    List<String> needs = new ArrayList<>();
                    for (int k = n; k > 0; k--) needs.add(in.next());
                    wiring.provide(part, counted(parts -> total(parts, needs)));
                }
                case "plus" -> wiring.wrap(part, fare -> km -> fare.of(km) + n);
                case "cap" -> wiring.wrap(part, fare -> km -> Math.min(n, fare.of(km)));
                case "fake" -> wirings.put(copyName, wiring.replace(part, counted(parts -> km -> n)));
                default -> {
                    made = 0;
                    Fare fare = wiring.build(part);
                    out.append(fare == null ? "nothing" : fare.of(n)).append(' ').append(made).append('\n');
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
