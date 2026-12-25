import java.io.*;
import java.util.*;

public class Main {
    static void update(long[] t, int i, long v) {
        for (; i < t.length; i += i & -i) t[i] = Math.max(t[i], v);
    }

    static long query(long[] t, int i) {
        long v = Long.MIN_VALUE / 4;
        for (; i > 0; i -= i & -i) v = Math.max(v, t[i]);
        return v;
    }

    static long bestEarning(int n, long U, long D, int[] h, long[] w) {
        int[] widths = h.clone();
        Arrays.sort(widths);
        int m = 0;
        for (int i = 0; i < n; i++) if (m == 0 || widths[m - 1] != widths[i]) widths[m++] = widths[i];
        long[] low = new long[m + 1], high = new long[m + 1];
        Arrays.fill(low, Long.MIN_VALUE / 4);
        Arrays.fill(high, Long.MIN_VALUE / 4);
        long answer = 0;
        for (int i = 0; i < n; i++) {
            int p = Arrays.binarySearch(widths, 0, m, h[i]) + 1;
            long narrower = query(low, p) - U * h[i];
            long wider = query(high, m + 1 - p) + D * h[i];
            long best = w[i] + Math.max(0, Math.max(narrower, wider));  // viz: take
            answer = Math.max(answer, best);
            update(low, p, best + U * h[i]);
            update(high, m + 1 - p, best - D * h[i]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long U = in.nextLong(), D = in.nextLong();
        int[] h = new int[n];
        long[] w = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(bestEarning(n, U, D, h, w));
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
