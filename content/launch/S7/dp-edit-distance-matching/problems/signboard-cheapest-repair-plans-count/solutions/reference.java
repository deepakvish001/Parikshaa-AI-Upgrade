import java.io.*;
import java.util.*;

public class Main {
    // returns {cost, number of cheapest plans}
    static int[] repairPlans(String a, String b) {
        final long mod = 1000000007;
        char[] s = a.toCharArray(), t = b.toCharArray();
        int m = t.length, low = 0;
        long many = 0;
        int[] cost = new int[m + 1];
        long[] ways = new long[m + 1];
        for (int j = 0; j <= m; j++) { cost[j] = j; ways[j] = 1; }
        for (int i = 1; i <= s.length; i++) {
            int dc = cost[0];
            long dw = ways[0];
            cost[0] = i;
            for (int j = 1; j <= m; j++) {
                int uc = cost[j];
                long uw = ways[j];
                int best = dc + (s[i - 1] != t[j - 1] ? 1 : 0);
                long total = dw;
                if (uc + 1 < best) { best = uc + 1; total = uw; }
                else if (uc + 1 == best) total += uw;
                int left = cost[j - 1] + 1;
                if (left < best) { best = left; total = ways[j - 1]; }
                else if (left == best) total += ways[j - 1];
                cost[j] = best;
                ways[j] = total % mod;
                dc = uc;
                dw = uw;
            }
            low = cost[m]; many = ways[m];  // viz: row
        }
        return new int[] {low, (int) many};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        int[] answer = repairPlans(a, b);
        System.out.println(answer[0] + " " + answer[1]);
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
