import java.io.*;
import java.util.*;

public class Main {
    static int leastRent(int[] length, int[] clash, int h) {
        int n = length.length, size = 1 << n;
        int[] rent = new int[size];
        int[] dp = new int[size];
        boolean[] fine = new boolean[size];
        fine[0] = true;
        for (int s = 1; s < size; s++) {
            int i = Integer.numberOfTrailingZeros(s), rest = s & (s - 1);
            rent[s] = Math.max(rent[rest], length[i]);
            fine[s] = fine[rest] && (clash[i] & rest) == 0 && Integer.bitCount(s) <= h;
        }
        for (int mask = 1; mask < size; mask++) {
            int low = mask & -mask, others = mask ^ low, best = 1000000000;
            for (int sub = others;; sub = (sub - 1) & others) {
                int day = sub | low;
                if (fine[day]) {
                    int total = dp[mask ^ day] + rent[day];  // viz: try
                    best = Math.min(best, total);
                }
                if (sub == 0) break;
            }
            dp[mask] = best;
        }
        return dp[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), h = in.nextInt();
        int[] length = new int[n];
        int[] clash = new int[n];
        for (int i = 0; i < n; i++) length[i] = in.nextInt();
        while (m-- > 0) {
            int a = in.nextInt() - 1, b = in.nextInt() - 1;
            clash[a] |= 1 << b;
            clash[b] |= 1 << a;
        }
        System.out.println(leastRent(length, clash, h));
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
