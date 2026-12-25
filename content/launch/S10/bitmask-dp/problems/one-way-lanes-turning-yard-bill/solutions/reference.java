import java.io.*;
import java.util.*;

public class Main {
    static long cheapestYards(int n, int[][] lanes, long[][] yard) {
        int[] near = new int[n];
        for (int[] lane : lanes) {
            near[lane[0] - 1] |= 1 << (lane[1] - 1);
            near[lane[1] - 1] |= 1 << (lane[0] - 1);
        }
        int size = 1 << n;
        long[] best = new long[size];
        Arrays.fill(best, Long.MAX_VALUE);
        best[0] = 0;
        for (int mask = 0; mask < size - 1; mask++) {
            long base = best[mask];  // viz: place
            for (int v = 0; v < n; v++) {
                if ((mask >> v & 1) != 0) continue;
                long total = base + yard[v][Integer.bitCount(near[v] & mask)];
                best[mask | (1 << v)] = Math.min(best[mask | (1 << v)], total);
            }
        }
        return best[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] lanes = new int[m][2];
        int[] deg = new int[n];
        for (int[] lane : lanes) {
            lane[0] = in.nextInt();
            lane[1] = in.nextInt();
            deg[lane[0] - 1]++;
            deg[lane[1] - 1]++;
        }
        long[][] yard = new long[n][];
        for (int v = 0; v < n; v++) {
            yard[v] = new long[deg[v] + 1];
            for (int k = 0; k <= deg[v]; k++) yard[v][k] = in.nextLong();
        }
        System.out.println(cheapestYards(n, lanes, yard));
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
