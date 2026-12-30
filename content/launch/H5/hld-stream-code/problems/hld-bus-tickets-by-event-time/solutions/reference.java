import java.io.*;
import java.util.*;

/** The count of one route in one final window. */
record FinalCount(int start, int route, int count) {}

class Tickets {
    private static final int SILENT = -1; // the top of a feed that has sent nothing

    private final int size, late;
    private final Map<Integer, Integer> top = new HashMap<>(); // open feed -> its largest time
    private final TreeMap<Integer, TreeMap<Integer, Integer>> windows = new TreeMap<>(); // start -> route -> count

    Tickets(int feeds, int size, int late) {
        this.size = size;
        this.late = late;
        for (int feed = 0; feed < feeds; feed++) top.put(feed, SILENT);
    }

    /** Every window that ends at this time or before is final. */
    private int mark() {
        if (top.isEmpty()) return Integer.MAX_VALUE;
        int lowest = Collections.min(top.values());
        return lowest == SILENT ? Integer.MIN_VALUE : lowest - late;
    }

    boolean add(int feed, int route, int time) {
        int start = time - time % size;
        if (start + size <= mark()) return false;
        windows.computeIfAbsent(start, s -> new TreeMap<>()).merge(route, 1, Integer::sum);
        top.merge(feed, time, Math::max);
        return true;
    }

    void close(int feed) {
        top.remove(feed);
    }

    /** The method final of the statement. */
    List<FinalCount> finals() {
        int mark = mark();
        List<FinalCount> out = new ArrayList<>();
        while (!windows.isEmpty() && windows.firstKey() + size <= mark) {
            var window = windows.pollFirstEntry();
            window.getValue().forEach((route, count) -> out.add(new FinalCount(window.getKey(), route, count)));
        }
        return out;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Tickets tickets = new Tickets(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int feed = Integer.parseInt(w[1]);
            if (w[0].equals("close")) tickets.close(feed);
            else if (!tickets.add(feed, Integer.parseInt(w[2]), Integer.parseInt(w[3]))) out.append(i).append(" late\n");
            for (FinalCount f : tickets.finals())
                out.append(i + " final " + f.start() + " " + f.route() + " " + f.count() + "\n");
        }
        System.out.print(out);
    }
}
