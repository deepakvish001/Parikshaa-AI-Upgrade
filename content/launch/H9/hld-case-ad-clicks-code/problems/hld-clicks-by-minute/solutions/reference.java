import java.io.*;
import java.util.*;

/** One line for the billing office. */
record Line(int minute, String ad, int count) {}

class Clicks {
    private record Place(int minute, String ad) {}
    private record Click(int at, String ad) {}
    private record Span(int start, int end) {
        boolean holds(int at) {
            return start <= at && at <= end;
        }
    }

    private final int wait, keep;
    private final Set<String> ids = new HashSet<>(); // every id that was ever counted
    private final Map<String, List<Click>> byPhone = new HashMap<>(); // the counted clicks of a phone
    private final Map<String, List<Span>> spans = new HashMap<>(); // the fake spans of a phone
    private final Map<Place, Integer> count = new HashMap<>(); // what is true now
    private final Map<Place, Integer> sent = new HashMap<>(); // what the office was last told
    // places touched since they were last looked at
    private final Set<Place> changed = new TreeSet<>(Comparator.comparingInt(Place::minute).thenComparing(Place::ad));

    Clicks(int wait, int keep) {
        this.wait = wait;
        this.keep = keep;
    }

    /** Every change of a count goes through here, so none is missed by the next close. */
    private void move(Click click, int step) {
        Place place = new Place(click.at / 60, click.ad);
        count.merge(place, step, Integer::sum);
        changed.add(place);
    }

    boolean click(int now, String id, String phone, String ad, int at) {
        if (ids.contains(id) || now - at > keep) return false;
        if (spans.getOrDefault(phone, List.of()).stream().anyMatch(span -> span.holds(at))) return false;
        ids.add(id);
        Click click = new Click(at, ad);
        byPhone.computeIfAbsent(phone, p -> new ArrayList<>()).add(click);
        move(click, 1);
        return true;
    }

    void fraud(String phone, int start, int end) {
        Span span = new Span(start, end);
        spans.computeIfAbsent(phone, p -> new ArrayList<>()).add(span);
        List<Click> honest = new ArrayList<>();
        for (Click click : byPhone.getOrDefault(phone, List.of())) {
            if (span.holds(click.at)) move(click, -1);
            else honest.add(click);
        }
        byPhone.put(phone, honest);
    }

    int live(String ad, int minute) {
        return count.getOrDefault(new Place(minute, ad), 0);
    }

    List<Line> close(int now) {
        List<Line> lines = new ArrayList<>();
        for (Iterator<Place> it = changed.iterator(); it.hasNext();) {
            Place place = it.next();
            if (now < 60 * (place.minute + 1) + wait) break; // the places after it are no earlier
            it.remove();
            int right = count.get(place);
            if (right == sent.getOrDefault(place, 0)) continue;
            sent.put(place, right);
            lines.add(new Line(place.minute, place.ad, right));
        }
        return lines;
    }

    int bill(String ad, int first, int last) {
        int sum = 0;
        for (int minute = first; minute <= last; minute++) sum += sent.getOrDefault(new Place(minute, ad), 0);
        return sum;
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
        Clicks clicks = new Clicks(num(s[0]), num(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "click" -> out.append(clicks.click(num(w[1]), w[2], w[3], w[4], num(w[5])) ? "counted\n" : "skipped\n");
                case "fraud" -> clicks.fraud(w[1], num(w[2]), num(w[3]));
                case "live" -> out.append(clicks.live(w[1], num(w[2]))).append("\n");
                case "close" -> {
                    List<Line> lines = clicks.close(num(w[1]));
                    out.append(lines.isEmpty() ? "sent nothing" : "sent");
                    for (Line line : lines) out.append(" " + line.minute() + "/" + line.ad() + "=" + line.count());
                    out.append("\n");
                }
                default -> out.append(clicks.bill(w[1], num(w[2]), num(w[3]))).append("\n");
            }
        }
        System.out.print(out);
    }
}
