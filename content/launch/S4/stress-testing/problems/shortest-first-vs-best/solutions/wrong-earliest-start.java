import java.io.*;
import java.util.*;

// Tempting: for the maximum, sort by START and take every slot that is free. One long slot that
// starts first blocks many short ones inside it, so this count is too small.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] slots = new long[n][];
        for (int i = 0; i < n; i++) slots[i] = new long[] {in.nextLong(), in.nextLong()};
        long[][] order = slots.clone();
        Arrays.sort(order, (a, b) -> {
            long la = a[1] - a[0], lb = b[1] - b[0];
            if (la != lb) return Long.compare(la, lb);
            return Long.compare(a[0], b[0]);
        });
        TreeMap<Long, Long> taken = new TreeMap<>();
        int g = 0;
        for (long[] s : order) {
            Map.Entry<Long, Long> before = taken.lowerEntry(s[1]);
            if (before != null && before.getValue() > s[0]) continue;
            taken.put(s[0], s[1]);
            g++;
        }
        Arrays.sort(slots, (a, b) -> Long.compare(a[0], b[0]));
        int best = 0;
        long last = 0;
        for (long[] s : slots) {
            if (s[0] >= last) {
                best++;
                last = s[1];
            }
        }
        System.out.print(g + " " + best + "\n" + (g == best ? "YES" : "NO") + "\n");
    }
}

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
