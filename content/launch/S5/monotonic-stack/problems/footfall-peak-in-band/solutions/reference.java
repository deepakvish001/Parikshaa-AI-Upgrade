import java.io.*;
import java.util.*;

public class Main {
    // Each stretch is counted at its LEFTMOST busiest day. For day i that is every stretch that starts after
    // left[i] (the previous day with footfall >= f[i]) and ends before right[i] (the next day with footfall > f[i]).
    // The count reaches 5 * 10^9 and the total 5 * 10^15: long. Returns {count, total}.
    static long[] steadyStretches(int[] f, int lo, int hi) {
        int n = f.length;
        int[] left = new int[n], right = new int[n], st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && f[st[top - 1]] < f[i]) top--;
            left[i] = top == 0 ? -1 : st[top - 1];
            st[top++] = i;
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && f[st[top - 1]] <= f[i]) top--;
            right[i] = top == 0 ? n : st[top - 1];
            st[top++] = i;
        }
        long cnt = 0, total = 0;
        for (int i = 0; i < n; i++) {
            long ways = (long) (i - left[i]) * (right[i] - i);  // viz: ways
            if (lo <= f[i] && f[i] <= hi) {
                cnt += ways;
                total += ways * f[i];
            }
        }
        return new long[] {cnt, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] f = new int[n];
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        long[] res = steadyStretches(f, lo, hi);
        System.out.println(res[0] + " " + res[1]);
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
