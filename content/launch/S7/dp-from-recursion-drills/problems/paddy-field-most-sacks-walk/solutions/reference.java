import java.io.*;
import java.util.*;

public class Main {
    static int mostSacks(int r, int c, int[][] field) {
        int[] best = new int[c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                int came = j == 0 ? best[j] : Math.max(best[j], best[j - 1]);
                best[j] = came + field[i][j];  // viz: plot
            }
        }
        return best[c - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[][] field = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) field[i][j] = in.nextInt();
        System.out.println(mostSacks(r, c, field));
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
