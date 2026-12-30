import java.io.*;
import java.util.*;

/** What a tick returns: the pool's size, and the names handed out, in order. */
record Tick(int size, List<String> names) {}

class LeafDesk {
    private record Photo(String name, int urgency, int arrival, int number) {}

    private final int step, per, low, high, rest;
    private int size, grown = 0, number = 0;
    private final Map<String, Photo> waiting = new HashMap<>();
    private final Map<String, Photo> held = new HashMap<>(); // photos with a worker

    LeafDesk(int step, int per, int low, int high, int rest) {
        this.step = step;
        this.per = per;
        this.low = low;
        this.high = high;
        this.rest = rest;
        size = low;
    }

    void add(int now, String name, int urgency) {
        waiting.put(name, new Photo(name, urgency, now, ++number));
    }

    void done(int now, String name) {
        held.remove(name);
    }

    void crash(int now, String name) {
        size--;
        waiting.put(name, held.remove(name));
    }

    Tick tick(int now) {
        int want = Math.min(high, Math.max(low, (waiting.size() + per - 1) / per));
        if (want > size) {
            size = want;
            grown = now;
        }

        Comparator<Photo> byScore = Comparator.comparingInt(p -> p.urgency() + (now - p.arrival()) / step);
        Comparator<Photo> rank = byScore.thenComparing(Photo::number, Comparator.reverseOrder());
        List<String> names = new ArrayList<>();
        while (!waiting.isEmpty() && held.size() < size) {
            Photo photo = Collections.max(waiting.values(), rank);
            waiting.remove(photo.name());
            held.put(photo.name(), photo);
            names.add(photo.name());
        }

        if (size > want && now - grown >= rest) size = Math.max(want, held.size());
        return new Tick(size, names);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int[] s = Arrays.stream(in.readLine().split(" ")).mapToInt(Integer::parseInt).toArray();
        LeafDesk desk = new LeafDesk(s[0], s[1], s[2], s[3], s[4]);
        List<String> held = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("add")) {
                desk.add(now, w[2], Integer.parseInt(w[3]));
            } else if (w[0].equals("tick")) {
                Tick tick = desk.tick(now);
                held.addAll(tick.names());
                out.append(tick.size()).append(" ").append(tick.names().isEmpty() ? "-" : String.join(" ", tick.names())).append("\n");
            } else if (Integer.parseInt(w[2]) <= held.size()) {
                String name = held.remove(Integer.parseInt(w[2]) - 1);
                if (w[0].equals("done")) desk.done(now, name);
                else desk.crash(now, name);
            }
        }
        System.out.print(out);
    }
}
