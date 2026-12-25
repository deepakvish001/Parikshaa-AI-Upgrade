import java.io.*;
import java.util.*;

public class Main {
    // lo[i] and hi[i] limit x[i] - x[i-1] (index 0 is not used). Fill marks and return the cost.
    static long wickPlan(int n, long[] t, long[] w, long[] lo, long[] hi, long[] marks) {
        PriorityQueue<long[]> left = new PriorityQueue<>((x, y) -> Long.compare(y[0], x[0]));
        PriorityQueue<long[]> right = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        long sl = 0, sr = 0, cost = 0;
        long[] anchor = new long[n];
        for (int i = 0; i < n; i++) {
            if (i > 0) { sl += lo[i]; sr += hi[i]; }
            left.add(new long[] {t[i] - sl, w[i]});
            right.add(new long[] {t[i] - sr, w[i]});
            while (true) {
                long a = left.peek()[0] + sl, b = right.peek()[0] + sr;
                if (a <= b) break;
                long[] p = left.poll();
                long[] q = right.poll();
                long m = Math.min(p[1], q[1]);
                cost += m * (a - b);
                if (p[1] > m) left.add(new long[] {p[0], p[1] - m});
                if (q[1] > m) right.add(new long[] {q[0], q[1] - m});
                left.add(new long[] {b - sl, m});
                right.add(new long[] {a - sr, m});
            }
            anchor[i] = left.peek()[0] + sl;  // viz: eve
        }
        marks[n - 1] = anchor[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            marks[i] = Math.min(Math.max(anchor[i], marks[i + 1] - hi[i + 1]), marks[i + 1] - lo[i + 1]);  // viz: back
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] t = new long[n], w = new long[n], lo = new long[n], hi = new long[n], marks = new long[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextLong();
            w[i] = in.nextLong();
            if (i > 0) {
                lo[i] = in.nextLong();
                hi[i] = in.nextLong();
            }
        }
        System.out.println(wickPlan(n, t, w, lo, hi, marks));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(marks[i]).append(i + 1 < n ? " " : "\n");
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
