import java.io.*;
import java.util.*;

class Matcher {
    /** place is the kind and the phone together, the key of the list it lies in. */
    private record Event(int time, int arrived, String name, String place, int usefulUntil) {}

    private final int before, after, late;
    private int mark = Integer.MIN_VALUE;
    private int arrived = 0;
    private final Map<String, List<Event>> kept = new HashMap<>();
    private final PriorityQueue<Event> leaving = new PriorityQueue<>(Comparator.comparingInt(Event::usefulUntil));

    Matcher(int before, int after, int late) {
        this.before = before;
        this.after = after;
        this.late = late;
    }

    /** The names of the partners, or null for a refused event. */
    List<String> add(String kind, int time, String phone, String name) {
        if (time < mark) return null;
        mark = Math.max(mark, time - late);
        forget();
        boolean bill = kind.equals("bill");
        int back = bill ? before : after;
        int ahead = bill ? after : before;
        List<String> partners = kept.getOrDefault((bill ? "pay " : "bill ") + phone, List.of()).stream()
            .filter(e -> time - back <= e.time() && e.time() <= time + ahead)
            .sorted(Comparator.comparingInt(Event::time).thenComparingInt(Event::arrived))
            .map(Event::name)
            .toList();

        Event event = new Event(time, ++arrived, name, kind + " " + phone, time + ahead);
        kept.computeIfAbsent(event.place(), p -> new ArrayList<>()).add(event);
        leaving.add(event);
        return partners;
    }

    private void forget() {
        while (!leaving.isEmpty() && leaving.peek().usefulUntil() < mark) {
            Event event = leaving.poll();
            List<Event> list = kept.get(event.place());
            list.remove(event);
            if (list.isEmpty()) kept.remove(event.place());
        }
    }

    int held() {
        return leaving.size();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Matcher matcher = new Matcher(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            List<String> partners = matcher.add(w[0], Integer.parseInt(w[1]), w[2], w[3]);
            out.append(w[3]);
            if (partners == null) {
                out.append(" late\n");
            } else {
                out.append(" pairs ").append(partners.isEmpty() ? "-" : String.join(" ", partners));
                out.append(" held ").append(matcher.held()).append("\n");
            }
        }
        System.out.print(out);
    }
}
