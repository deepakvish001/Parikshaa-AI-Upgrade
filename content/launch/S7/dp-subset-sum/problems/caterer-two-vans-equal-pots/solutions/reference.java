import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest difference when the pot counts differ by at most 1.
    static int vanGap(int n, int[] w) {
        int half = n / 2;
        int total = 0;
        for (int x : w) total += x;
        boolean[][] can = new boolean[half + 1][total + 1];
        can[0][0] = true;
        int seen = 0;
        for (int i = 0; i < n; i++) {
            seen += w[i];
            for (int k = Math.min(i + 1, half); k > 0; k--) {
                for (int s = seen; s >= w[i]; s--) can[k][s] |= can[k - 1][s - w[i]];  // viz: put
            }
        }
        int best = total;
        for (int s = 0; s <= total; s++) {
            if (can[half][s]) best = Math.min(best, Math.abs(total - 2 * s));
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(vanGap(n, w));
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
