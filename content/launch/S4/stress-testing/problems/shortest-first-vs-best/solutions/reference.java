import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] slots = new long[n][];
        for (int i = 0; i < n; i++) slots[i] = new long[] {in.nextLong(), in.nextLong()};

        // Raju's rule: the shortest slot first (ties: the earlier start), taken if it is still free.
        long[][] order = slots.clone();
        Arrays.sort(order, (a, b) -> {
            long la = a[1] - a[0], lb = b[1] - b[0];
            if (la != lb) return Long.compare(la, lb);
            return Long.compare(a[0], b[0]);
        });
        TreeMap<Long, Long> taken = new TreeMap<>();   // start -> end of every taken slot; they never overlap
        int g = 0;
        for (long[] s : order) {
            long l = s[0], r = s[1];
            Map.Entry<Long, Long> before = taken.lowerEntry(r);   // the taken slot with the largest start below r
            if (before != null && before.getValue() > l) {
                continue;   // viz: skip
            }
            taken.put(l, r);
            g++;   // viz: take
        }

        // The true maximum: by end time, take every slot that starts at or after the last end.
        Arrays.sort(slots, (a, b) -> Long.compare(a[1], b[1]));
        int best = 0;
        long last = 0;
        for (long[] s : slots) {
            long l = s[0], r = s[1];
            if (l >= last) {
                best++;
                last = r;   // viz: best
            }
        }
        System.out.print(g + " " + best + "\n" + (g == best ? "YES" : "NO") + "\n");
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
