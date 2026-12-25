import java.io.*;
import java.util.*;

public class Main {
    static long bestUse(int W, int T, int[] w, int[] v) {
        long[] free = new long[W + 1], tied = new long[W + 1];
        long best = 0;
        for (int i = 0; i < w.length; i++) {
            int x = w[i];
            for (int c = W; c >= x; c--) tied[c] = Math.max(tied[c], tied[c - x] + v[i]);
            if (x <= T)
                for (int c = 0; c <= W; c++) tied[c] = Math.max(tied[c], free[c] + v[i]);
            for (int c = W; c >= x; c--) free[c] = Math.max(free[c], free[c - x] + v[i]);
            best = Math.max(free[W], tied[W]);  // viz: thing
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), W = in.nextInt(), T = in.nextInt();
        int[] w = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(bestUse(W, T, w, v));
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
