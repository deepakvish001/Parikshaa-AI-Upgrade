import java.io.*;
import java.util.*;

public class Main {
    static int countShows(int d, int[] lo, int[] hi) {
        final int mod = 1000000007, top = 2000;
        int[] ways = new int[top + 1];
        int[] pre = new int[top + 1];
        int[] cur = new int[top + 1];
        for (int v = lo[0]; v <= hi[0]; v++) ways[v] = 1;
        for (int i = 1; i < lo.length; i++) {
            int run = 0;
            for (int v = 0; v <= top; v++) {
                run = (run + ways[v]) % mod;
                pre[v] = run;
            }
            Arrays.fill(cur, 0);
            for (int v = lo[i]; v <= hi[i]; v++) {
                long value = run;
                if (d > 0) {
                    value = v >= d ? pre[v - d] : 0;
                    if (v + d <= top) value += run - pre[v + d - 1] + mod;
                }
                cur[v] = (int) (value % mod);  // viz: level
            }
            int[] swap = ways;
            ways = cur;
            cur = swap;
        }
        long answer = 0;
        for (int x : ways) answer += x;
        return (int) (answer % mod);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] lo = new int[n];
        int[] hi = new int[n];
        for (int i = 0; i < n; i++) {
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
        }
        System.out.println(countShows(d, lo, hi));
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
