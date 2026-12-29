import java.io.*;
import java.util.*;

interface Plugin {
    long handle(int number);
}

interface Maker {
    Plugin make(int setting);
}

class PluginRegistry {
    private final Map<String, Maker> makers = new TreeMap<>();

    boolean register(String name, Maker maker) { return makers.putIfAbsent(name, maker) == null; }

    boolean unregister(String name) { return makers.remove(name) != null; }

    Plugin create(String name, int setting) {
        Maker maker = makers.get(name);
        return maker == null ? null : maker.make(setting);
    }

    List<String> names() { return new ArrayList<>(makers.keySet()); }
}

class RunningTotal implements Plugin {
    private long sum;

    RunningTotal(int start) { sum = start; }

    public long handle(int number) {
        sum += number;
        return sum;
    }

    static boolean install(PluginRegistry registry) { return registry.register("total", RunningTotal::new); }
}

class UpperLimit implements Plugin {
    private final int limit;

    UpperLimit(int limit) { this.limit = limit; }

    public long handle(int number) { return Math.min(number, limit); }

    static boolean install(PluginRegistry registry) { return registry.register("limit", UpperLimit::new); }
}

// ---- The program around your classes. ----
class Times implements Plugin {
    static int calls = 0;
    private final int setting;

    Times(int setting) {
        this.setting = setting;
        calls++;
    }

    public long handle(int number) { return (long) number * setting; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        PluginRegistry registry = new PluginRegistry();
        Map<String, Plugin> items = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "install" -> {
                    boolean total = in.next().equals("total");
                    boolean done = total ? RunningTotal.install(registry) : UpperLimit.install(registry);
                    out.append(done ? "yes" : "no");
                }
                case "own" -> out.append(registry.register(in.next(), Times::new) ? "yes" : "no");
                case "remove" -> out.append(registry.unregister(in.next()) ? "yes" : "no");
                case "make" -> {
                    String item = in.next();
                    Plugin made = registry.create(in.next(), in.nextInt());
                    if (made != null) items.put(item, made);
                    out.append(made == null ? "refused" : "made");
                }
                case "send" -> {
                    Plugin plugin = items.get(in.next());
                    int number = in.nextInt();
                    out.append(plugin == null ? "none" : String.valueOf(plugin.handle(number)));
                }
                case "names" -> {
                    List<String> got = registry.names();
                    out.append(got.isEmpty() ? "-" : String.join(" ", got));
                    got.add("changed");
                }
                default -> out.append(Times.calls);
            }
            out.append('\n');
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
