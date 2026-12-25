import java.io.*;
import java.util.*;

public class Main {
    static long first, other;
    static int source;

    static void offer(long value, int j) {
        if (value > first) {
            if (j != source) other = first;
            first = value;
            source = j;
        } else if (j != source && value > other) {
            other = value;
        }
    }

    // a[1..n] are the points, a[0] is unused. Return the first mover's lead.
    static long bestLead(int n, int k, long[] a) {
        long[] best = new long[n + 2], second = new long[n + 2];
        int[] head = new int[n + 1], nxt = new int[n + 1];
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(y[0], x[0]));
        for (int i = n; i >= 1; i--) {
            boolean late = i < n && second[i + 1] > best[i + 1];
            if (i < n && !late) heap.add(new long[] {a[i + 1] - best[i + 1], i + 1});
            while (!heap.isEmpty() && heap.peek()[1] > i + k) heap.poll();
            first = Long.MIN_VALUE;
            other = Long.MIN_VALUE;
            source = 0;
            if (!heap.isEmpty()) {
                long[] top = heap.poll();
                offer(top[0], (int) top[1]);
                while (!heap.isEmpty() && heap.peek()[1] > i + k) heap.poll();
                if (!heap.isEmpty()) offer(heap.peek()[0], (int) heap.peek()[1]);
                heap.add(top);
            }
            for (int j = head[i]; j != 0; j = nxt[j]) offer(a[j] - second[j], j);
            if (late) heap.add(new long[] {a[i + 1] - best[i + 1], i + 1});
            if (first == Long.MIN_VALUE) continue;
            best[i] = first;  // viz: back
            second[i] = other == Long.MIN_VALUE ? 0 : other;
            int before = 2 * i - source;
            if (before >= 1) {
                nxt[i] = head[before];
                head[before] = i;
            }
        }
        return best[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        System.out.println(bestLead(n, k, a));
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
