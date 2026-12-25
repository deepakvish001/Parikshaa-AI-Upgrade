import java.io.*;
import java.util.*;

class Entry {
    final int id;
    long score;
    long arrival;

    Entry(int id, long score, long arrival) {
        this.id = id;
        this.score = score;
        this.arrival = arrival;
    }
}

class Ward {
    private final Comparator<Entry> order = Comparator.comparingLong((Entry e) -> e.score).reversed()
            .thenComparingLong(e -> e.arrival);
    private PriorityQueue<Entry> heap = new PriorityQueue<>(order);
    private final HashMap<Integer, Entry> now = new HashMap<>();
    private long arrivals = 0;

    void arrive(int id, int score) {
        Entry e = new Entry(id, score, ++arrivals);
        now.put(id, e);
        heap.offer(e);
    }

    void change(int id, int delta) {
        Entry old = now.get(id);
        if (old == null) return;
        Entry e = new Entry(id, old.score + delta, old.arrival);
        now.put(id, e);
        heap = new PriorityQueue<>(order);
        for (Entry x : now.values()) heap.offer(x);
    }

    void leave(int id) {
        now.remove(id);
    }

    int call() {
        while (!heap.isEmpty()) {
            Entry e = heap.poll();
            if (now.get(e.id) == e) {
                now.remove(e.id);
                return e.id;
            }
        }
        return -1;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Ward ward = new Ward();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String what = in.next();
            if (what.equals("call")) {
                out.append(ward.call()).append('\n');
                continue;
            }
            int id = in.nextInt();
            if (what.equals("leave")) ward.leave(id);
            else if (what.equals("arrive")) ward.arrive(id, in.nextInt());
            else ward.change(id, in.nextInt());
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
