import java.io.*;
import java.util.*;

class Log {
    final StringBuilder out = new StringBuilder();

    void write(String line) { out.append(line).append('\n'); }
}

interface Plugin {
    String name();
}

interface StartHook {
    void onStart();
}

interface SaveHook {
    void onSave(String file);
}

interface StopHook {
    void onStop();
}

/** The old base class: all hooks, all empty. */
abstract class FullPlugin implements Plugin, StartHook, SaveHook, StopHook {
    protected final String name;
    protected final Log log;

    FullPlugin(String name, Log log) {
        this.name = name;
        this.log = log;
    }

    public String name() { return name; }

    public void onStart() {}

    public void onSave(String file) {}

    public void onStop() {}
}

class Greeter extends FullPlugin {
    Greeter(String name, Log log) { super(name, log); }

    public void onStart() { log.write(name + " hello"); }
}

class SaveCounter extends FullPlugin {
    private int count = 0;

    SaveCounter(String name, Log log) { super(name, log); }

    public void onSave(String file) { count++; }

    public void onStop() {
        log.write(name + " saved " + count);
        count = 0;
    }
}

class PluginHost {
    private final List<FullPlugin> plugins = new ArrayList<>();
    private boolean running = false;

    boolean add(Plugin plugin) {
        if (!(plugin instanceof FullPlugin full)) return false;
        for (FullPlugin p : plugins) if (p.name().equals(full.name())) return false;
        plugins.add(full);
        if (running) full.onStart();
        return true;
    }

    boolean start() {
        if (running) return false;
        running = true;
        for (FullPlugin p : plugins) p.onStart();
        return true;
    }

    boolean save(String file) {
        if (running) for (FullPlugin p : plugins) p.onSave(file);
        return running;
    }

    boolean stop() {
        if (!running) return false;
        running = false;
        for (int i = plugins.size() - 1; i >= 0; i--) plugins.get(i).onStop();
        return true;
    }
}

// ---- The program around your classes. ----
class Door implements Plugin, StartHook, StopHook {
    private final String name;
    private final Log log;

    Door(String name, Log log) {
        this.name = name;
        this.log = log;
    }

    public String name() { return name; }

    public void onStart() { log.write(name + " opened"); }

    public void onStop() { log.write(name + " closed"); }
}

class Mirror implements Plugin, SaveHook {
    private final String name;
    private final Log log;

    Mirror(String name, Log log) {
        this.name = name;
        this.log = log;
    }

    public String name() { return name; }

    public void onSave(String file) { log.write(name + " copied " + file); }
}

public class Main {
    static String hooks(Plugin p) {
        List<String> has = new ArrayList<>();
        if (p instanceof StartHook) has.add("start");
        if (p instanceof SaveHook) has.add("save");
        if (p instanceof StopHook) has.add("stop");
        return has.isEmpty() ? "-" : String.join(" ", has);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Log log = new Log();
        PluginHost host = new PluginHost();
        Map<String, Plugin> known = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next();
            switch (what) {
                case "start" -> log.write(host.start() ? "ok" : "no");
                case "save" -> log.write(host.save(in.next()) ? "ok" : "no");
                case "stop" -> log.write(host.stop() ? "ok" : "no");
                case "hooks" -> log.write(hooks(known.get(in.next())));
                default -> {
                    String name = in.next();
                    Plugin p = switch (what) {
                        case "greeter" -> new Greeter(name, log);
                        case "counter" -> new SaveCounter(name, log);
                        case "door" -> new Door(name, log);
                        default -> new Mirror(name, log);
                    };
                    log.write(host.add(p) ? "added" : "taken");
                    known.putIfAbsent(name, p);
                }
            }
        }
        System.out.print(log.out);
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
