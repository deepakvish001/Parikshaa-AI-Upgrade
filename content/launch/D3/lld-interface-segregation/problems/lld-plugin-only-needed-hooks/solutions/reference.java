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

class Greeter implements Plugin, StartHook {
    private final String name;
    private final Log log;

    Greeter(String name, Log log) {
        this.name = name;
        this.log = log;
    }

    public String name() { return name; }

    public void onStart() { log.write(name + " hello"); }
}

class SaveCounter implements Plugin, SaveHook, StopHook {
    private final String name;
    private final Log log;
    private int count = 0;

    SaveCounter(String name, Log log) {
        this.name = name;
        this.log = log;
    }

    public String name() { return name; }

    public void onSave(String file) { count++; }

    public void onStop() {
        log.write(name + " saved " + count);
        count = 0;
    }
}

class PluginHost {
    private final Set<String> names = new HashSet<>();
    private final List<StartHook> starts = new ArrayList<>();
    private final List<SaveHook> saves = new ArrayList<>();
    private final List<StopHook> stops = new ArrayList<>();
    private boolean running = false;

    boolean add(Plugin plugin) {
        if (!names.add(plugin.name())) return false;
        if (plugin instanceof SaveHook hook) saves.add(hook);
        if (plugin instanceof StopHook hook) stops.add(hook);
        if (plugin instanceof StartHook hook) {
            starts.add(hook);
            if (running) hook.onStart();
        }
        return true;
    }

    boolean start() {
        if (running) return false;
        running = true;
        for (StartHook hook : starts) hook.onStart();
        return true;
    }

    boolean save(String file) {
        if (!running) return false;
        for (SaveHook hook : saves) hook.onSave(file);
        return true;
    }

    boolean stop() {
        if (!running) return false;
        running = false;
        for (int i = stops.size() - 1; i >= 0; i--) stops.get(i).onStop();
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
