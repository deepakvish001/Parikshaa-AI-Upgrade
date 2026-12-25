import java.io.*;
import java.util.*;

public class Main {
    // flights[i] = {u, v, w}. Return the smallest total, or null if n cannot be reached.
    static Long cheapestFare(int n, int[][] flights) {
        long INF = Long.MAX_VALUE / 4;
        long[] best = new long[n + 1];
        Arrays.fill(best, INF);
        best[1] = 0;
        for (int round = 1; round < n; round++) {
            boolean changed = false;
            for (int[] f : flights) {
                int u = f[0], v = f[1], w = f[2];
                if (best[u] < INF && best[u] + w < best[v]) {
                    best[v] = best[u] + w;  // viz: lower
                    changed = true;
                }
            }
            if (!changed) break;
        }
        return best[n] < INF ? best[n] : null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] flights = new int[m][3];
        for (int[] f : flights) for (int j = 0; j < 3; j++) f[j] = in.nextInt();
        Long answer = cheapestFare(n, flights);
        System.out.println(answer == null ? "unreachable" : String.valueOf(answer));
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
