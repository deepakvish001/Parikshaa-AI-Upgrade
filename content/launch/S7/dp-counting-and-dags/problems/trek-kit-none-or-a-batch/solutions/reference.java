import java.io.*;
import java.util.*;

public class Main {
    // kind i: weight s[i], take 0 or lo[i]..hi[i] pieces. Return the loads of weight w mod 1000000007.
    static int countLoads(int w, int[] s, int[] lo, int[] hi) {
        long mod = 1000000007;
        long[] dp = new long[w + 1];
        dp[0] = 1;
        for (int i = 0; i < s.length; i++) {
            long[] run = dp.clone();
            for (int x = s[i]; x <= w; x++) run[x] = (run[x] + run[x - s[i]]) % mod;
            long near = (long) lo[i] * s[i], far = (hi[i] + 1L) * s[i];
            long[] fresh = dp.clone();
            for (long at = near; at <= w; at++) {
                int x = (int) at;
                long block = run[(int) (x - near)] - (x >= far ? run[(int) (x - far)] : 0);
                fresh[x] = ((fresh[x] + block) % mod + mod) % mod;  // viz: add
            }
            dp = fresh;
        }
        return (int) dp[w];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int w = in.nextInt();
        int[] s = new int[n];
        int[] lo = new int[n];
        int[] hi = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
        }
        System.out.println(countLoads(w, s, lo, hi));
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
