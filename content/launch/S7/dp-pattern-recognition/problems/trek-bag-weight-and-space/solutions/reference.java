import java.io.*;
import java.util.*;

public class Main {
    static int bestComfort(int[][] gear, int W, int V) {
        int[][] best = new int[W + 1][V + 1];
        for (int[] g : gear) {
            for (int w = W; w >= g[0]; w--)
                for (int v = V; v >= g[1]; v--)
                    best[w][v] = Math.max(best[w][v], best[w - g[0]][v - g[1]] + g[2]);
            int top = best[W][V];  // viz: piece
        }
        return best[W][V];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), W = in.nextInt(), V = in.nextInt();
        int[][] gear = new int[n][3];
        for (int[] g : gear)
            for (int k = 0; k < 3; k++) g[k] = in.nextInt();
        System.out.println(bestComfort(gear, W, V));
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
