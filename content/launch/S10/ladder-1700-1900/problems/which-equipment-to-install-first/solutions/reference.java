import java.io.*;
import java.util.*;

public class Main {
    // contracts[j] = {p, mask}: bit i of mask means kind i is needed
    static long minLoss(int[] t, int[][] contracts) {
        int n = t.length, full = 1 << n;
        long[] ready = new long[full], best = new long[full];
        for (int[] c : contracts) ready[c[1]] += c[0];
        for (int i = 0; i < n; i++)
            for (int mask = 0; mask < full; mask++)
                if ((mask >> i & 1) != 0) ready[mask] += ready[mask ^ (1 << i)];
        Arrays.fill(best, Long.MAX_VALUE);
        best[0] = 0;
        for (int mask = 0; mask + 1 < full; mask++) {
            long here = best[mask];  // viz: set
            long rate = ready[full - 1] - ready[mask];
            for (int i = 0; i < n; i++)
                if ((mask >> i & 1) == 0) best[mask | 1 << i] = Math.min(best[mask | 1 << i], here + t[i] * rate);
        }
        return best[full - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        int[][] contracts = new int[m][2];
        for (int j = 0; j < m; j++) {
            contracts[j][0] = in.nextInt();
            String need = in.next();
            for (int i = 0; i < n; i++)
                if (need.charAt(i) == '1') contracts[j][1] |= 1 << i;
        }
        System.out.println(minLoss(t, contracts));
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
