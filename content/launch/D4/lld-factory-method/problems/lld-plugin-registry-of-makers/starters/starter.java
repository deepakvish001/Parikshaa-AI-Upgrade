import java.io.*;
import java.util.*;

interface Plugin {
    long handle(int number);
}

interface Maker {
    Plugin make(int setting);
}

class PluginRegistry {
    boolean register(String name, Maker maker) { return false; } // TODO

    boolean unregister(String name) { return false; }

    Plugin create(String name, int setting) { return null; }

    List<String> names() { return new ArrayList<>(); }
}

class RunningTotal implements Plugin {
    RunningTotal(int start) {}

    public long handle(int number) { return 0; }

    static boolean install(PluginRegistry registry) { return false; }
}

class UpperLimit implements Plugin {
    UpperLimit(int limit) {}

    public long handle(int number) { return 0; }

    static boolean install(PluginRegistry registry) { return false; }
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
