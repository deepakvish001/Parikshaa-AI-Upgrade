import java.io.*;
import java.util.*;

public class Main {
    // Return the most strips used by two borders of equal length, 0 if none.
    static int mostStrips(int n, int[] s) {
        int total = 0;
        for (int x : s) total += x;
        int[] best = new int[total + 1];
        java.util.Arrays.fill(best, -1);
        best[0] = 0;
        for (int x : s) {
            int[] nxt = best.clone();
            for (int d = 0; d <= total; d++) {
                if (best[d] < 0) continue;
                if (d + x <= total) nxt[d + x] = Math.max(nxt[d + x], best[d] + 1);
                int e = Math.abs(d - x);
                if (e <= total) nxt[e] = Math.max(nxt[e], best[d] + 1);
            }
            best = nxt;  // viz: strip
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(mostStrips(n, s));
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
