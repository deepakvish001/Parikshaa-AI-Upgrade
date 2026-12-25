import java.io.*;
import java.util.*;

public class Main {
    // Returns null when the last island cannot be reached.
    static Long mostPearls(long[] pearl) {
        int n = pearl.length;
        final long none = Long.MIN_VALUE;
        long[] best = new long[n];
        java.util.Arrays.fill(best, none);
        best[0] = pearl[0];
        for (int i = 1; i < n; i++) {
            long before = none;
            if (i >= 2) before = best[i - 2];
            if (i >= 3 && best[i - 3] > before) before = best[i - 3];
            if (before != none) best[i] = before + pearl[i];  // viz: land
        }
        return best[n - 1] == none ? null : best[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] pearl = new long[n];
        for (int i = 0; i < n; i++) pearl[i] = in.nextLong();
        Long total = mostPearls(pearl);
        System.out.println(total == null ? "NO" : total.toString());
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
