import java.io.*;
import java.util.*;

interface Service {
    long call(String key);
}

class Clock {
    private long time = 0;

    long now() { return time; }

    void sleep(long ms) { time += ms; }
}

class Counts {
    private final Map<String, Long> numbers = new HashMap<>();

    void add(String name, long amount) { numbers.merge(name, amount, Long::sum); }

    long get(String name) { return numbers.getOrDefault(name, 0L); }
}

class Retry implements Service {
    Retry(Service inner, int tries, long wait, Clock clock, Counts counts) {} // TODO

    public long call(String key) { return 0; }
}

class Cache implements Service {
    Cache(Service inner, long life, Clock clock, Counts counts) {}

    public long call(String key) { return 0; }
}

class Timing implements Service {
    Timing(Service inner, Clock clock, Counts counts) {}

    public long call(String key) { return 0; }
}

class Client implements Service {
    Client(Service service, int tries, long wait, long life, Clock clock, Counts counts) {}

    public long call(String key) { return 0; }
}

// ---- The program around your classes. ----
class Remote implements Service {
    final Map<String, Long> values = new HashMap<>();
    private final Clock clock;
    long slow = 0;
    int failing = 0, visits = 0;

    Remote(Clock clock) { this.clock = clock; }

    public long call(String key) {
        visits++;
        clock.sleep(slow);
        if (failing > 0) {
            failing--;
            return -1;
        }
        return values.getOrDefault(key, -1L);
    }
}

public class Main {
    static Service stacked(Service service, String order, int tries, long wait, long life, Clock clock, Counts counts) {
        for (char letter : order.toCharArray()) {
            if (letter == 'r') service = new Retry(service, tries, wait, clock, counts);
            else if (letter == 'c') service = new Cache(service, life, clock, counts);
            else service = new Timing(service, clock, counts);
        }
        return service;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Clock clock = new Clock();
        Remote remote = new Remote(clock);
        Map<String, Service> made = new HashMap<>();
        Map<String, Counts> countsOf = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "set" -> remote.values.put(in.next(), in.nextLong());
                case "slow" -> remote.slow = in.nextLong();
                case "fail" -> remote.failing = in.nextInt();
                case "pass" -> clock.sleep(in.nextLong());
                case "client" -> {
                    String x = in.next();
                    countsOf.put(x, new Counts());
                    made.put(x, new Client(remote, in.nextInt(), in.nextLong(), in.nextLong(), clock, countsOf.get(x)));
                }
                case "stack" -> {
                    String x = in.next();
                    countsOf.put(x, new Counts());
                    made.put(x, stacked(remote, in.next(), in.nextInt(), in.nextLong(), in.nextLong(), clock, countsOf.get(x)));
                }
                case "ask" -> out.append(made.get(in.next()).call(in.next())).append('\n');
                case "counts" -> {
                    Counts counts = countsOf.get(in.next());
                    StringJoiner line = new StringJoiner(" ");
                    for (String n : "calls hits misses stale retries gaveup ms".split(" ")) line.add("" + counts.get(n));
                    out.append(line).append('\n');
                }
                default -> out.append(remote.visits).append('\n');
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
