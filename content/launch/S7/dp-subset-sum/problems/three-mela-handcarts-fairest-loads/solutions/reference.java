import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest (heaviest - lightest) over all loadings of three carts.
    static int smallestSpread(int n, int[] w) {
        int total = 0;
        for (int x : w) total += x;
        boolean[][] can = new boolean[total + 1][total + 1];
        can[0][0] = true;
        int seen = 0;
        for (int x : w) {
            seen += x;
            for (int a = seen; a >= 0; a--) {
                for (int b = seen - a; b >= 0; b--) {
                    if ((a >= x && can[a - x][b]) || (b >= x && can[a][b - x])) can[a][b] = true;  // viz: sack
                }
            }
        }
        int best = total;
        for (int a = 0; a <= total; a++) {
            for (int b = 0; a + b <= total; b++) {
                if (!can[a][b]) continue;
                int c = total - a - b;
                best = Math.min(best, Math.max(a, Math.max(b, c)) - Math.min(a, Math.min(b, c)));
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(smallestSpread(n, w));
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
