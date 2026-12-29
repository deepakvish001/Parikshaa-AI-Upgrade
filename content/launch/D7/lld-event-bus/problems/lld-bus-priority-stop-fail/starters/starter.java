import java.io.*;
import java.util.*;

interface Handler {
    boolean handle(String event);
}

class Report {
    final int called, failed;
    final boolean stopped;

    Report(int called, int failed, boolean stopped) {
        this.called = called;
        this.failed = failed;
        this.stopped = stopped;
    }
}

class EventBus {
    // TODO
    int subscribe(Handler handler, int priority) { return 0; }

    boolean cancel(int id) { return false; }

    Report publish(String event) { return new Report(0, 0, false); }

    List<Integer> failures() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Log implements Handler {
    final String name, word;

    Log(String name, String word) {
        this.name = name;
        this.word = word;
    }

    public boolean handle(String event) {
        Main.say(name);
        return false;
    }
}

class Stop extends Log {
    Stop(String name, String word) { super(name, word); }

    public boolean handle(String event) {
        super.handle(event);
        return event.equals(word);
    }
}

class Break extends Log {
    Break(String name, String word) { super(name, word); }

    public boolean handle(String event) {
        super.handle(event);
        if (event.equals(word)) throw new IllegalStateException("broken");
        return false;
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void say(Object x) { out.append(x).append('\n'); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        EventBus bus = new EventBus();
        Handler handler = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String cmd = in.next();
            switch (cmd) {
                case "new" -> bus = new EventBus();
                case "log", "stop", "break" -> {
                    String name = in.next();
                    int priority = in.nextInt();
                    if (cmd.equals("log")) handler = new Log(name, "");
                    else if (cmd.equals("stop")) handler = new Stop(name, in.next());
                    else handler = new Break(name, in.next());
                    say(bus.subscribe(handler, priority));
                }
                case "again" -> say(bus.subscribe(handler, in.nextInt()));
                case "cancel" -> say(bus.cancel(in.nextInt()) ? "ok" : "no");
                case "emit" -> {
                    Report r = bus.publish(in.next());
                    say(r.called + " " + r.failed + " " + (r.stopped ? "yes" : "no"));
                }
                default -> {
                    List<Integer> got = bus.failures();
                    StringJoiner line = new StringJoiner(" ").setEmptyValue("-");
                    for (int id : got) line.add("" + id);
                    say(line);
                    got.clear();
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
