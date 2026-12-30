import java.io.*;
import java.util.*;

/** What you act through. */
interface Port {
    void send(String name, int copy);

    void cancel(String name, int copy);

    /** Tells the boat the height, or null when there is none. */
    void finish(String name, Integer height);
}

class Hedger {
    /** How many copies of an open question were sent, and how many of them failed. */
    private static class Question {
        int sent = 1, failed = 0;
    }

    private final Port port;
    private final Map<String, Question> open = new HashMap<>();

    Hedger(Port port) {
        this.port = port;
    }

    void ask(String name) {
        open.put(name, new Question());
        port.send(name, 1);
    }

    private void sendSecond(String name, Question question) {
        if (question.sent == 2) return;
        question.sent = 2;
        port.send(name, 2);
    }

    void ring(String name) {
        Question question = open.get(name);
        if (question != null) sendSecond(name, question);
    }

    void answer(String name, int copy, Integer height) {
        Question question = open.get(name);
        if (question == null) return;
        if (height == null) {
            question.failed++;
            sendSecond(name, question);
            if (question.failed < 2) return;
        } else if (question.sent == 2 && question.failed == 0) {
            port.cancel(name, 3 - copy);
        }
        open.remove(name);
        port.finish(name, height);
    }
}

// ---- The program around your class. ----
/** Something that happens; kind 0 asks, 1 and 2 answer, 3 rings. */
record Event(int time, int line, int kind) {}

/** The network and the clock. */
class Network implements Port {
    final StringBuilder log = new StringBuilder();
    private final List<String[]> rows;
    private final Map<String, Integer> lines = new HashMap<>();
    private final PriorityQueue<Event> events = new PriorityQueue<>(
        Comparator.comparingInt(Event::time).thenComparingInt(Event::line).thenComparingInt(Event::kind));
    private final Map<String, Integer> stopped = new HashMap<>(); // name and copy -> when it was cancelled
    private int time = 0;

    Network(int delay, List<String[]> rows) {
        this.rows = rows;
        for (int i = 0; i < rows.size(); i++) {
            int asked = Integer.parseInt(rows.get(i)[1]);
            lines.put(rows.get(i)[0], i);
            events.add(new Event(asked, i, 0));
            events.add(new Event(asked + delay, i, 3));
        }
    }

    private void write(String name, String what) {
        log.append(time).append(" ").append(name).append(" ").append(what).append("\n");
    }

    public void send(String name, int copy) {
        write(name, "send " + copy);
        int i = lines.get(name);
        events.add(new Event(time + Integer.parseInt(rows.get(i)[2 * copy]), i, copy));
    }

    public void cancel(String name, int copy) {
        write(name, "cancel " + copy);
        stopped.put(name + " " + copy, time);
    }

    public void finish(String name, Integer height) {
        write(name, height == null ? "failed" : "done " + height);
    }

    void run(Hedger hedger) {
        while (!events.isEmpty()) {
            Event event = events.remove();
            time = event.time();
            String[] row = rows.get(event.line());
            int kind = event.kind();
            if (kind == 0) {
                hedger.ask(row[0]);
            } else if (kind == 3) {
                hedger.ring(row[0]);
            } else if (time <= stopped.getOrDefault(row[0] + " " + kind, time)) {
                String reply = row[2 * kind + 1];
                hedger.answer(row[0], kind, reply.equals("bad") ? null : Integer.valueOf(reply));
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int delay = Integer.parseInt(in.readLine().trim());
        List<String[]> rows = new ArrayList<>();
        for (int i = 1; i < q; i++) rows.add(in.readLine().split(" "));
        Network network = new Network(delay, rows);
        network.run(new Hedger(network));
        System.out.print(network.log);
    }
}
