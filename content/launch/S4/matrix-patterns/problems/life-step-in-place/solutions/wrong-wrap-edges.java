import java.io.*;
import java.util.*;

// Treats the village as if its edges were joined: a house on the left edge counts the
// houses on the right edge as neighbours (and top with bottom), using (i + di + n) % n.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), t = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++) {
            String row = in.next();
            for (int j = 0; j < m; j++) g[i][j] = row.charAt(j) - '0';
        }
        for (int night = 0; night < t; night++) {
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) {
                    int lit = 0;
                    for (int di = -1; di <= 1; di++)
                        for (int dj = -1; dj <= 1; dj++) {
                            if (di == 0 && dj == 0) continue;
                            int a = (i + di + n) % n, b = (j + dj + m) % m;
                            lit += g[a][b] & 1;
                        }
                    boolean on = (g[i][j] & 1) == 1 ? (lit >= 2 && lit <= 4) : (lit == 3);
                    if (on) g[i][j] |= 2;
                }
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) g[i][j] >>= 1;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) out.append((char) ('0' + g[i][j]));
            out.append('\n');
        }
        System.out.print(out);
    }
}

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
