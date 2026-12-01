import java.io.*;
import java.util.*;

public class Main {
    // Two heaps hold the window: lo (a max-heap of {value, index}) keeps the smaller half and hi (a min-heap)
    // the larger half. Pairs (value, index) are all different, so the order is total. A value that leaves the
    // window is NOT removed at once (lazy deletion): we only lower the count of live values on its side, and
    // throw it away when it reaches a top. loSize == hiSize or hiSize + 1, so the top of lo is the lower median.
    // WRONG: compares values by subtracting them. For values near +-2 * 10^9 the difference does not fit in an
    // int, the sign flips, and the heaps put values on the wrong side.
    static int cmp(long[] p, long[] q) {
        if (p[0] != q[0]) return (int) (p[0] - q[0]);  // WRONG: the difference can pass 2^31 and wrap
        return Long.compare(p[1], q[1]);
    }

    static long[] windowMedians(long[] a, int k) {
        PriorityQueue<long[]> lo = new PriorityQueue<>((p, q) -> cmp(q, p));
        PriorityQueue<long[]> hi = new PriorityQueue<>((p, q) -> cmp(p, q));
        int loSize = 0, hiSize = 0, start = 0;
        long[] out = new long[a.length - k + 1];
        int cnt = 0;
        for (int i = 0; i < a.length; i++) {
            long[] cur = {a[i], i};
            while (!lo.isEmpty() && lo.peek()[1] < start) lo.poll();
            if (loSize > 0 && cmp(cur, lo.peek()) < 0) {
                lo.add(cur);
                loSize++;
            } else {
                hi.add(cur);
                hiSize++;
            }
            if (i >= k) {
                int j = i - k;  // this day leaves the window
                while (!lo.isEmpty() && lo.peek()[1] < start) lo.poll();
                if (loSize > 0 && cmp(new long[] {a[j], j}, lo.peek()) <= 0) loSize--;
                else hiSize--;
                start = j + 1;
            }
            while (loSize > hiSize + 1) {
                while (lo.peek()[1] < start) lo.poll();
                hi.add(lo.poll());
                loSize--;
                hiSize++;
            }
            while (loSize < hiSize) {
                while (hi.peek()[1] < start) hi.poll();
                lo.add(hi.poll());
                hiSize--;
                loSize++;
            }
            if (i >= k - 1) {
                while (lo.peek()[1] < start) lo.poll();
                long med = lo.peek()[0];
                out[cnt++] = med;
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int k = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            long[] m = windowMedians(a, k);
            for (int q = 0; q < m.length; q++) {
                if (q > 0) sb.append(' ');
                sb.append(m[q]);
            }
            sb.append('\n');
        }
        System.out.print(sb);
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
