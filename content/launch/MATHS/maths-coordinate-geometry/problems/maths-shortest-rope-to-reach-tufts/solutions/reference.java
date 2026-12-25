import java.io.*;
import java.util.*;

public class Main {
    // Return {r, reached}.
    static long[] shortestRope(long px, long py, long[] x, long[] y, int k) {
        int n = x.length;
        long[] far = new long[n];
        for (int i = 0; i < n; i++) {
            far[i] = (x[i] - px) * (x[i] - px) + (y[i] - py) * (y[i] - py);  // viz: measure
        }
        java.util.Arrays.sort(far);
        long want = far[k - 1];
        long r = (long) Math.sqrt((double) want);
        while (r > 0 && r * r >= want) r--;
        while (r * r < want) r++;
        int reached = k;
        while (reached < n && far[reached] <= r * r) reached++;
        return new long[] {r, reached};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long px = in.nextLong(), py = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        long[] a = shortestRope(px, py, x, y, k);
        System.out.println(a[0] + " " + a[1]);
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
