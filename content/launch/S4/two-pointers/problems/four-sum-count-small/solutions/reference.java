import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        // pairs[s] = how many pairs i < j < k have w[i] + w[j] = s, for the current third index k
        HashMap<Long, Long> pairs = new HashMap<>(2 * n * n + 16);
        long total = 0;   // up to C(1000, 4), about 4 * 10^10: needs 64 bits
        for (int k = 2; k + 1 < n; k++) {
            int j = k - 1;   // the pairs that end at j = k - 1 become usable now
            for (int i = 0; i < j; i++) {
                long s = w[i] + w[j];
                pairs.merge(s, 1L, Long::sum);   // viz: add
            }
            for (int l = k + 1; l < n; l++) {
                long ways = pairs.getOrDefault(t - w[k] - w[l], 0L);
                if (ways != 0) {
                    total += ways;   // viz: match
                }
            }
        }
        System.out.println(total);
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
