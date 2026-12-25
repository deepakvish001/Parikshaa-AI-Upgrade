import java.io.*;
import java.util.*;

public class Main {
    static long[] old, now, gain;
    static int sz;

    static void solve(int lo, int hi, int a, int b) {
        if (lo > hi) return;
        int x = (lo + hi) / 2, pick = a;
        long top = Long.MIN_VALUE;
        for (int y = Math.max(a, x - sz); y <= Math.min(b, x - 1); y++) {
            long value = old[y] + gain[x - y];
            if (value > top) { top = value; pick = y; }
        }
        now[x] = Math.max(now[x], top);
        solve(lo, x - 1, a, pick);  // viz: fill
        solve(x + 1, hi, pick, b);
    }

    // Field i costs fee[i] once; its blocks are loads[j], rate[j] for j in start[i] .. start[i+1]-1.
    static long bestEarning(int m, int W, long[] fee, int[] start, int[] loads, int[] rate) {
        old = new long[W + 1];
        for (int i = 0; i < m; i++) {
            sz = 0;
            for (int j = start[i]; j < start[i + 1]; j++) sz += loads[j];
            gain = new long[sz + 1];
            gain[0] = -fee[i];
            int d = 0;
            for (int j = start[i]; j < start[i + 1]; j++)
                for (int c = 0; c < loads[j]; c++) { d++; gain[d] = gain[d - 1] + rate[j]; }
            now = old.clone();
            solve(1, W, 0, W - 1);
            old = now;
        }
        return old[W];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), W = in.nextInt();
        long[] fee = new long[m];
        int[] start = new int[m + 1], loads = new int[10000], rate = new int[10000];
        for (int i = 0; i < m; i++) {
            fee[i] = in.nextLong();
            int s = in.nextInt();
            start[i + 1] = start[i] + s;
            for (int j = start[i]; j < start[i + 1]; j++) {
                loads[j] = in.nextInt();
                rate[j] = in.nextInt();
            }
        }
        System.out.println(bestEarning(m, W, fee, start, loads, rate));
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
