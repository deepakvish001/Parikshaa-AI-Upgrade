import java.io.*;
import java.util.*;

public class Main {
    static boolean hasPayingLoop(int n, int[][] flights) {
        long[] low = new long[n + 1];
        for (int round = 0; round < n; round++) {
            boolean changed = false;
            for (int[] f : flights) {
                int u = f[0], v = f[1], w = f[2];
                if (low[u] + w < low[v]) {
                    low[v] = low[u] + w;  // viz: lower
                    changed = true;
                }
            }
            if (!changed) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] flights = new int[m][3];
        for (int[] f : flights) for (int j = 0; j < 3; j++) f[j] = in.nextInt();
        System.out.println(hasPayingLoop(n, flights) ? "YES" : "NO");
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
