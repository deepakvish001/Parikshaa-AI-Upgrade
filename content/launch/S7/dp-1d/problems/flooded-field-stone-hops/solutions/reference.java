import java.io.*;
import java.util.*;

public class Main {
    static long countCrossings(String field, int lo, int hi) {
        int n = field.length();
        long mod = 1000000007L;
        long[] sums = new long[n + 1];
        sums[1] = 1;
        long ways = 1;
        for (int i = 1; i < n; i++) {
            ways = 0;
            if (field.charAt(i) == '.' && i >= lo) ways = (sums[i - lo + 1] - sums[Math.max(0, i - hi)] + mod) % mod;
            sums[i + 1] = (sums[i] + ways) % mod;  // viz: stone
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int lo = in.nextInt();
        int hi = in.nextInt();
        String field = in.next();
        System.out.println(countCrossings(field, lo, hi));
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
