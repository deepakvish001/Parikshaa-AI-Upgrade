import java.io.*;
import java.util.*;

interface Screen {
    boolean show(String text);
}

class Event {
    final String topic, text;

    Event(String topic, String text) {
        this.topic = topic;
        this.text = text;
    }
}

interface Listener {
    void on(Event event);
}

class EventBus {
    private final Map<String, List<Listener>> listeners = new HashMap<>();
    private final Deque<Event> queue = new ArrayDeque<>();
    private boolean busy = false;

    void subscribe(String topic, Listener listener) {
        listeners.computeIfAbsent(topic, t -> new ArrayList<>()).add(listener);
    }

    void publish(Event event) {
        queue.add(event);
        if (busy) return;
        busy = true;
        while (!queue.isEmpty()) {
            Event next = queue.remove();
            for (Listener l : listeners.getOrDefault(next.topic, List.of())) l.on(next);
        }
        busy = false;
    }
}

class Kitchen {
    private static final String[] TOPICS = {"order.new", "order.ready", "order.cancel", "kitchen.clear"};
    private final EventBus bus = new EventBus();
    private final TreeMap<Integer, String> dishes = new TreeMap<>();
    private int last = 0;

    Kitchen(Screen screen) {
        for (String topic : TOPICS) bus.subscribe(topic, event -> screen.show(event.text));
    }

    int order(String dish) {
        dishes.put(++last, dish);
        bus.publish(new Event("order.new", "new " + last + " " + dish));
        return last;
    }

    String ready(int number) {
        if (!dishes.containsKey(number)) return "none";
        String dish = dishes.remove(number);
        bus.publish(new Event("order.ready", "ready " + number + " " + dish));
        if (dishes.isEmpty()) bus.publish(new Event("kitchen.clear", "all clear"));
        return "served"; // TODO: the screen may answer false
    }

    String cancel(int number) {
        if (!dishes.containsKey(number)) return "none";
        String dish = dishes.remove(number);
        bus.publish(new Event("order.cancel", "cancel " + number + " " + dish));
        if (dishes.isEmpty()) bus.publish(new Event("kitchen.clear", "all clear"));
        return "cancelled";
    }

    List<Integer> openOrders() { return new ArrayList<>(dishes.keySet()); }
}

// ---- The program around your classes. ----
class WallScreen implements Screen {
    private final String name;
    private final StringBuilder out;
    boolean watched = true;

    WallScreen(String name, StringBuilder out) {
        this.name = name;
        this.out = out;
    }

    public boolean show(String text) {
        out.append('[').append(name).append("] ").append(text).append('\n');
        return watched;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, WallScreen> screens = new HashMap<>();
        Map<String, Kitchen> kitchens = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next(), said = "";
            switch (command) {
                case "kitchen" -> {
                    screens.put(name, new WallScreen(name, out));
                    kitchens.put(name, new Kitchen(screens.get(name)));
                }
                case "look" -> screens.get(name).watched = in.next().equals("yes");
                case "order" -> said += kitchens.get(name).order(in.next());
                case "ready" -> said = kitchens.get(name).ready(in.nextInt());
                case "cancel" -> said = kitchens.get(name).cancel(in.nextInt());
                default -> {
                    StringJoiner list = new StringJoiner(" ").setEmptyValue("-");
                    for (int n : kitchens.get(name).openOrders()) list.add("" + n);
                    said = list.toString();
                }
            }
            if (!said.isEmpty()) out.append(said).append('\n');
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
