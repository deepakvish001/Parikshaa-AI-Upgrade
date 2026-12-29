import java.io.*;
import java.util.*;

interface Plugin {
    String name();

    List<String> needs();

    boolean start();

    void stop();
}

class PluginHost {
    private final Map<String, Plugin> plugins = new LinkedHashMap<>();
    private final Map<String, String> states = new HashMap<>();
    private final List<String> running = new ArrayList<>();

    boolean add(Plugin plugin) {
        if (plugins.putIfAbsent(plugin.name(), plugin) != null) return false;
        states.put(plugin.name(), "off");
        return true;
    }

    List<String> startAll() {
        int before = running.size();
        Set<String> tried = new HashSet<>();
        for (String name : plugins.keySet()) bringUp(name, tried);
        return new ArrayList<>(running.subList(before, running.size()));
    }

    private boolean bringUp(String name, Set<String> tried) {
        if (!plugins.containsKey(name) || isRunning(name) || !tried.add(name)) return isRunning(name);
        Plugin plugin = plugins.get(name);
        states.put(name, "blocked");
        boolean ready = true;
        for (String need : plugin.needs()) {
            if (!bringUp(need, tried)) ready = false;
        }
        if (ready) {
            boolean good = plugin.start();
            states.put(name, good ? "running" : "failed");
            if (good) running.add(name);
        }
        return isRunning(name);
    }

    List<String> stop(String name) {
        Set<String> going = new HashSet<>();
        if (isRunning(name)) going.add(name);
        for (String other : running) {
            for (String need : plugins.get(other).needs()) {
                if (going.contains(need)) going.add(other);
            }
        }
        return halt(going);
    }

    List<String> stopAll() { return halt(new HashSet<>(running)); }

    private List<String> halt(Set<String> going) {
        List<String> order = new ArrayList<>(running);
        order.retainAll(going);
        Collections.reverse(order);
        for (String name : order) {
            plugins.get(name).stop();
            states.put(name, "off");
        }
        running.removeAll(going);
        return order;
    }

    private boolean isRunning(String name) { return state(name).equals("running"); }

    String state(String name) { return states.getOrDefault(name, "unknown"); }

    List<String> running() { return new ArrayList<>(running); }
}

// ---- The program around your classes. ----
class Part implements Plugin {
    private final String name;
    private final List<String> needs;
    private int fails;

    Part(String name, int fails, List<String> needs) {
        this.name = name;
        this.fails = fails;
        this.needs = needs;
    }

    public String name() { return name; }

    public List<String> needs() { return needs; }

    public boolean start() {
        boolean good = --fails < 0;
        Main.say((good ? "+" : "!") + name);
        return good;
    }

    public void stop() { Main.say("-" + name); }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void say(Object x) { out.append(x).append('\n'); }

    static void show(List<String> names) {
        say(names.isEmpty() ? "-" : String.join(" ", names));
        names.clear();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        PluginHost host = new PluginHost();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> host = new PluginHost();
                case "add" -> {
                    String name = in.next();
                    int fails = in.nextInt();
                    List<String> needs = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) needs.add(in.next());
                    say(host.add(new Part(name, fails, needs)) ? "ok" : "no");
                }
                case "state" -> say(host.state(in.next()));
                case "start" -> show(host.startAll());
                case "stop" -> show(host.stop(in.next()));
                case "stopall" -> show(host.stopAll());
                default -> show(host.running());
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
