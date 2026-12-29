import java.io.*;
import java.util.*;

interface Plugin {
    String name();

    List<String> needs();

    boolean start();

    void stop();
}

class PluginHost {
    // TODO
    boolean add(Plugin plugin) { return false; }

    List<String> startAll() { return new ArrayList<>(); }

    List<String> stop(String name) { return new ArrayList<>(); }

    List<String> stopAll() { return new ArrayList<>(); }

    String state(String name) { return ""; }

    List<String> running() { return new ArrayList<>(); }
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
