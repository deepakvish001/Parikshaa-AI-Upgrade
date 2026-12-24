import java.io.*;
import java.util.*;

public class Main {
    static int fewestFlights(int n, int[][] flights, long budget, int k) {
        long INF = Long.MAX_VALUE / 4;
        long[] before = new long[n + 1];
        Arrays.fill(before, INF);
        before[1] = 0;
        for (int used = 1; used <= k; used++) {
            long[] now = before.clone();
            for (int[] f : flights) {
                int u = f[0], v = f[1], w = f[2];
                if (before[u] < INF && before[u] + w < now[v]) {
                    now[v] = before[u] + w;  // viz: better
                }
            }
            if (now[n] < INF && now[n] <= budget) return used;
            before = now;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long budget = in.nextLong();
        int k = in.nextInt();
        int[][] flights = new int[m][3];
        for (int[] f : flights) for (int j = 0; j < 3; j++) f[j] = in.nextInt();
        System.out.println(fewestFlights(n, flights, budget, k));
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
