import java.io.*;
import java.util.*;

public class Main {
    // trays holds bit masks of elephants. Return the fewest tests in the worst case, or -1.
    static int fewestTests(int n, int[] trays, int kits) {
        final int NEVER = 99;
        int full = (1 << n) - 1;
        int[] prev = new int[full + 1], cur = new int[full + 1];
        for (int s = 1; s <= full; s++)
            if ((s & (s - 1)) != 0) prev[s] = NEVER;
        for (int k = 0; k < kits; k++) {
            for (int s = 1; s <= full; s++) {
                if ((s & (s - 1)) == 0) continue;
                int best = NEVER;
                for (int t : trays) {
                    int a = s & t;
                    if (a != 0 && a != s) best = Math.min(best, 1 + Math.max(prev[a], cur[s ^ a]));
                }
                cur[s] = best;  // viz: group
            }
            prev = cur.clone();
        }
        return prev[full] >= NEVER ? -1 : prev[full];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), kits = in.nextInt();
        int[] trays = new int[m];
        for (int j = 0; j < m; j++) {
            String row = in.next();
            for (int i = 0; i < n; i++)
                if (row.charAt(i) == '1') trays[j] |= 1 << i;
        }
        System.out.println(fewestTests(n, trays, kits));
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
