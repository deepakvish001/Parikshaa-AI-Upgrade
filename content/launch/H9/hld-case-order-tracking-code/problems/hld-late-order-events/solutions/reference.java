import java.io.*;
import java.util.*;

/** What the app shows of an order. */
record Status(String status, String refund, List<Integer> refused) {}

class Orders {
    private static final List<String> KINDS = List.of("placed", "accepted", "cooked", "picked", "delivered", "cancelled");
    private static final Map<String, Set<String>> BEFORE = Map.of(
            "placed", Set.of("none"),
            "accepted", Set.of("placed"),
            "cooked", Set.of("accepted"),
            "picked", Set.of("cooked"),
            "delivered", Set.of("picked"),
            "cancelled", Set.of("placed", "accepted", "cooked"));

    private record Event(int at, String kind, int id) {}

    /** The last step, the time of each step that counts, the refused ids. */
    private record Story(String last, Map<String, Integer> times, List<Integer> refused) {}

    private static final Comparator<Event> STORY_ORDER =
            Comparator.comparingInt(Event::at).thenComparing(e -> KINDS.indexOf(e.kind)).thenComparing(Event::id);

    private final int wait, limit;
    private final Set<Integer> arrived = new HashSet<>();
    private final Map<Integer, TreeSet<Event>> events = new HashMap<>();

    Orders(int wait, int limit) {
        this.wait = wait;
        this.limit = limit;
    }

    private TreeSet<Event> eventsOf(int order) {
        return events.computeIfAbsent(order, o -> new TreeSet<>(STORY_ORDER));
    }

    /** Goes through the events as they happened. */
    private Story story(int order) {
        String last = "none";
        Map<String, Integer> times = new HashMap<>();
        List<Integer> refused = new ArrayList<>();
        for (Event event : eventsOf(order)) {
            if (BEFORE.get(event.kind).contains(last)) {
                last = event.kind;
                times.put(last, event.at);
            } else {
                refused.add(event.id);
            }
        }
        return new Story(last, times, refused);
    }

    private boolean isClosed(int order, int now) {
        Story story = story(order);
        boolean ended = story.last.equals("delivered") || story.last.equals("cancelled");
        return ended && now - story.times.get(story.last) >= wait;
    }

    String event(int now, int id, int order, String kind, int at) {
        if (!arrived.add(id)) return "repeat";
        if (isClosed(order, now)) return "closed";
        eventsOf(order).add(new Event(at, kind, id));
        return "taken";
    }

    Status status(int order) {
        Story story = story(order);
        String refund = "no";
        if (story.last.equals("cancelled")) refund = "full";
        else if (story.last.equals("delivered") && story.times.get("delivered") - story.times.get("cooked") > limit) refund = "cold";
        return new Status(story.last, refund, story.refused);
    }
}

// ---- The program around your class. ----
public class Main {
    static int num(String word) {
        return Integer.parseInt(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = num(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Orders orders = new Orders(num(s[0]), num(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("event")) {
                out.append(w[2] + " " + orders.event(num(w[1]), num(w[2]), num(w[3]), w[4], num(w[5])) + "\n");
                continue;
            }
            Status got = orders.status(num(w[1]));
            out.append("order " + w[1] + " " + got.status() + " " + got.refund());
            if (got.refused().isEmpty()) out.append(" -");
            for (int id : got.refused()) out.append(" ").append(id);
            out.append("\n");
        }
        System.out.print(out);
    }
}
