import java.io.*;
import java.util.*;

public class Main {
    static long countCuts(long[] x, long[] y, long d) {
        int n = x.length;
        long[] px = new long[2 * n], py = new long[2 * n], pre = new long[2 * n];
        for (int k = 0; k < 2 * n; k++) {
            px[k] = x[k % n] - x[0];
            py[k] = y[k % n] - y[0];
        }
        for (int k = 0; k + 1 < 2 * n; k++) pre[k + 1] = pre[k] + px[k] * py[k + 1] - py[k] * px[k + 1];
        long total = pre[n], low = total - 2 * d, high = total + 2 * d, count = 0;
        int start = 0, end = 0;
        for (int i = 0; i < n; i++) {
            int last = i + n - 1;
            long base = pre[i], xi = px[i], yi = py[i];
            start = Math.max(start, i + 2);
            while (start < last && 2 * (pre[start] - base + px[start] * yi - py[start] * xi) < low) start++;
            end = Math.max(end, start);
            while (end < last && 2 * (pre[end] - base + px[end] * yi - py[end] * xi) <= high) end++;
            count += end - start;  // viz: block
        }
        return count / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(countCuts(x, y, d));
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
