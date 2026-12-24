import java.io.*;
import java.util.*;

public class Main {
    // Return how many weights in 1..m one order can have.
    static int countOrders(int n, int m, int[] w, int[] lo, int[] hi) {
        boolean[] can = new boolean[m + 1];
        can[0] = true;
        for (int i = 0; i < n; i++) {
            long x = w[i], a = lo[i], b = hi[i];
            if (a * x > m) continue;
            boolean[] nxt = can.clone();
            for (int r = 0; r < x && r <= m; r++) {
                int inside = 0;
                for (long j = 0, s = r; s <= m; j++, s += x) {
                    if (j >= a && can[(int) (s - a * x)]) inside++;
                    if (j > b && can[(int) (s - (b + 1) * x)]) inside--;
                    if (inside > 0) nxt[(int) s] = true;
                }
            }
            can = nxt;  // viz: kind
        }
        int total = 0;
        for (int s = 1; s <= m; s++) if (can[s]) total++;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] w = new int[n], lo = new int[n], hi = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
        }
        System.out.println(countOrders(n, m, w, lo, hi));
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
