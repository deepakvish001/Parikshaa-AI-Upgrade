import java.io.*;
import java.util.*;

public class Main {
    static long mostEarned(int k, int[] x, int[] y) {
        final long LOW = -(1L << 60);
        long[] one = new long[k + 1], two = new long[k + 1];
        Arrays.fill(one, LOW);
        Arrays.fill(two, LOW);
        one[0] = x[0];
        two[0] = y[0];
        long best = Math.max(x[0], y[0]);
        for (int i = 1; i < x.length; i++) {
            for (int u = k; u > 0; u--) {
                long p = one[u], q = two[u];
                one[u] = Math.max(p + x[i], two[u - 1]);
                two[u] = Math.max(q + y[i], one[u - 1]);
            }
            one[0] += x[i];
            two[0] += y[i];
            for (int u = 0; u <= k; u++) best = Math.max(best, Math.max(one[u], two[u]));  // viz: evening
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        for (int i = 0; i < n; i++) y[i] = in.nextInt();
        System.out.println(mostEarned(k, x, y));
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
