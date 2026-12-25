import java.io.*;
import java.util.*;

public class Main {
    static long best;

    static void solve(long[] x, long[] h, int[] L, int[] R, int a, int b, int c, int d) {
        if (a > b) return;
        int mid = (a + b) / 2, i = L[mid], pick = c;
        long top = Long.MIN_VALUE;
        for (int k = c; k <= d; k++) {
            int j = R[k];
            long value = (h[i] + h[j]) * (x[j] - x[i]);  // viz: try
            if (value > top) { top = value; pick = k; }
        }
        best = Math.max(best, top);
        solve(x, h, L, R, a, mid - 1, c, pick);
        solve(x, h, L, R, mid + 1, b, pick, d);
    }

    static long bestSheet(long[] x, long[] h) {
        int n = x.length;
        int[] L = new int[n], stack = new int[n], R = new int[n];
        int nl = 1, nr = 1;
        stack[0] = n - 1;
        for (int i = 1; i < n; i++) if (h[i] > h[L[nl - 1]]) L[nl++] = i;
        for (int j = n - 2; j >= 0; j--) if (h[j] > h[stack[nr - 1]]) stack[nr++] = j;
        for (int k = 0; k < nr; k++) R[k] = stack[nr - 1 - k];
        best = 0;
        solve(x, h, L, R, 0, nl - 1, 0, nr - 1);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], h = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        System.out.println(bestSheet(x, h));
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
