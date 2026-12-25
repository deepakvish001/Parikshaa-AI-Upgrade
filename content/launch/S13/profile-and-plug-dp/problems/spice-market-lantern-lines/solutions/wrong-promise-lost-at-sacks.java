import java.io.*;
import java.util.*;

public class Main {
    // cost[i][j] is 0 for sacks. Return the smallest total cost.
    static long lanternCost(int n, int m, int[][] cost) {
        final long far = 1000000000000000000L;
        int size = 1;
        for (int j = 0; j < m; j++) size *= 3;
        // plain, bright, owed: the current row has nothing yet, a lantern, an open promise
        long[] plain = new long[size], bright = new long[size], owed = new long[size];
        Arrays.fill(plain, far);
        Arrays.fill(bright, far);
        Arrays.fill(owed, far);
        plain[0] = 0;
        for (int i = 0; i < n; i++) {
            int step = 1;
            for (int j = 0; j < m; j++) {
                long price = cost[i][j];  // viz: cell
                for (int x = 0; x < size; x++) {
                    if (x / step % 3 != 0) continue;
                    int y = x + step, z = y + step;
                    long a = plain[x], b = plain[y], c = plain[z], d = bright[x], e = bright[y], f = bright[z];
                    long quiet = Math.min(Math.min(a, b), Math.min(d, e));
                    if (price > 0) {
                        long open = Math.min(Math.min(c, f), Math.min(owed[x], Math.min(owed[y], owed[z])));
                        plain[x] = far;
                        plain[z] = Math.min(c, a);
                        owed[x] = Math.min(owed[x], a);
                        bright[y] = Math.min(e, Math.min(quiet, open) + price);
                    } else {
                        plain[x] = Math.min(quiet, c);
                        plain[y] = plain[z] = far;
                        bright[x] = bright[y] = bright[z] = far;
                        owed[x] = owed[y] = owed[z] = far;
                    }
                }
                step *= 3;
            }
            for (int x = 0; x < size; x++) {
                plain[x] = Math.min(plain[x], bright[x]);
                bright[x] = owed[x] = far;
            }
        }
        long best = far;
        for (int x = 0; x < size; x++) {
            int rest = x;
            while (rest > 0 && rest % 3 != 2) rest /= 3;
            if (rest == 0) best = Math.min(best, plain[x]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] cost = new int[n][m];
        for (int[] row : cost) for (int j = 0; j < m; j++) row[j] = in.nextInt();
        System.out.println(lanternCost(n, m, cost));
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
