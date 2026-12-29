import java.io.*;
import java.util.*;

class Event {
    final String type, text;

    Event(String type, String text) {
        this.type = type;
        this.text = text;
    }
}

interface Handler {
    void handle(Event event);
}

class EventBus {
    // TODO
    boolean addType(String name, String parent) { return false; }

    int subscribe(String type, Handler handler) { return 0; }

    boolean unsubscribe(int id) { return false; }

    int publish(Event event) { return 0; }
}

// ---- The program around your classes. ----
class Logger implements Handler {
    private final String name;

    Logger(String name) { this.name = name; }

    public void handle(Event e) { Main.out.append(name + " " + e.type + " " + e.text + "\n"); }
}

class Once extends Logger {
    private final EventBus bus;
    int id;

    Once(String name, EventBus bus) {
        super(name);
        this.bus = bus;
    }

    public void handle(Event e) {
        super.handle(e);
        bus.unsubscribe(id);
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void say(Object x) { out.append(x).append('\n'); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        EventBus[] buses = {new EventBus(), new EventBus()};
        EventBus bus = buses[0];
        Map<String, Logger> loggers = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "bus" -> bus = buses[in.nextInt() - 1];
                case "type" -> say(bus.addType(in.next(), in.next()) ? "ok" : "no");
                case "on" -> say(bus.subscribe(in.next(), loggers.computeIfAbsent(in.next(), Logger::new)));
                case "once" -> {
                    String type = in.next();
                    Once once = new Once(in.next(), bus);
                    once.id = bus.subscribe(type, once);
                    say(once.id);
                }
                case "off" -> say(bus.unsubscribe(in.nextInt()) ? "ok" : "no");
                default -> say(bus.publish(new Event(in.next(), in.next())));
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
