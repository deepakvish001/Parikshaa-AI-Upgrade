import java.io.*;
import java.util.*;

public class Main {
    // Returns the number of rounds in which at least one student steps out.
    // The stack keeps students still waiting for a taller-or-equal student behind them;
    // heights on it strictly fall from bottom to top. stR[j] is the round in which stH[j] steps out (0 = never).
    static int roundsToSettle(int[] h) {
        int n = h.length;
        int[] stH = new int[n], stR = new int[n];
        int top = 0, best = 0;
        for (int x : h) {
            int r = 0;
            while (top > 0 && stH[top - 1] <= x) {
                r = Math.max(r, stR[top - 1]);
                top--;  // viz: pop
            }
            r = (top == 0) ? 0 : r + 1;  // viz: round
            stH[top] = x;
            stR[top] = r;
            top++;
            best = Math.max(best, r);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] h = new int[n];
            for (int i = 0; i < n; i++) h[i] = in.nextInt();
            out.append(roundsToSettle(h)).append('\n');
        }
        System.out.print(out);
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
