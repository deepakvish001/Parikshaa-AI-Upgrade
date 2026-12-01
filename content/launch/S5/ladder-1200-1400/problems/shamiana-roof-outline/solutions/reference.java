import java.io.*;
import java.util.*;

public class Main {
    // Sweep over the x positions where a roof starts or ends. Roofs that have started wait in a
    // max-heap by height; a roof that has ended is thrown away only when it reaches the top (lazy
    // deletion). The outline height at x is the top's height, or 0 if no roof is left.
    static List<long[]> roofOutline(long[][] tents) {
        int n = tents.length;
        long[] xs = new long[2 * n];
        for (int i = 0; i < n; i++) {
            xs[2 * i] = tents[i][0];
            xs[2 * i + 1] = tents[i][1];
        }
        Arrays.sort(xs);
        Arrays.sort(tents, (a, b) -> Long.compare(a[0], b[0]));
        // {height, end}: Java's PriorityQueue is a min-heap, so the comparator is reversed
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(b[0], a[0]));
        int k = 0;
        List<long[]> out = new ArrayList<>();
        long prev = 0;
        for (int q = 0; q < xs.length; q++) {
            if (q > 0 && xs[q] == xs[q - 1]) continue;
            long x = xs[q];
            while (k < n && tents[k][0] <= x) {
                heap.add(new long[] {tents[k][2], tents[k][1]});
                k++;
            }
            while (!heap.isEmpty() && heap.peek()[1] <= x) {
                heap.poll();  // viz: drop
            }
            long cur = heap.isEmpty() ? 0 : heap.peek()[0];
            if (cur != prev) {
                out.add(new long[] {x, cur});  // viz: point
                prev = cur;
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] tents = new long[n][3];
        for (int i = 0; i < n; i++) {
            tents[i][0] = in.nextLong();
            tents[i][1] = in.nextLong();
            tents[i][2] = in.nextLong();
        }
        List<long[]> out = roofOutline(tents);
        StringBuilder sb = new StringBuilder();
        sb.append(out.size()).append('\n');
        for (long[] p : out) sb.append(p[0]).append(' ').append(p[1]).append('\n');
        System.out.print(sb);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
