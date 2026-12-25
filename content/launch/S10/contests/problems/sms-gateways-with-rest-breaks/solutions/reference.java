import java.io.*;
import java.util.*;

public class Main {
    static long sentBy(long t, long k, long[][] gates) {
        long total = 0;
        for (long[] g : gates) {
            long cycle = g[1] * g[0] + g[2];
            long full = t / cycle;
            total += full * g[1] + Math.min(g[1], (t - full * cycle) / g[0]);
            if (total >= k) break;
        }
        return total;
    }

    static long earliestTime(long k, long[][] gates) {
        long low = 0;
        long high = k * gates[0][0] + (k - 1) / gates[0][1] * gates[0][2];
        while (high - low > 1) {
            long mid = low + (high - low) / 2;
            long got = sentBy(mid, k, gates);  // viz: try
            if (got >= k) high = mid;
            else low = mid;
        }
        return high;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[][] gates = new long[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) gates[i][j] = in.nextLong();
        System.out.println(earliestTime(k, gates));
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
