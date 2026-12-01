import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), t = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++) {
            String row = in.next();
            for (int j = 0; j < m; j++) g[i][j] = row.charAt(j) - '0';
        }
        // bit 0 = the lamp tonight, bit 1 = the lamp tomorrow (filled in during the night)
        for (int night = 0; night < t; night++) {
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < m; j++) {
                    int lit = 0;
                    for (int a = Math.max(0, i - 1); a <= Math.min(n - 1, i + 1); a++)
                        for (int b = Math.max(0, j - 1); b <= Math.min(m - 1, j + 1); b++)
                            if ((a != i || b != j) && (g[a][b] & 1) == 1) lit++;   // read bit 0 only
                    boolean on = (g[i][j] & 1) == 1 ? (lit >= 2 && lit <= 4) : (lit == 3);
                    g[i][j] |= (on ? 1 : 0) << 1;   // viz: cell
                }
            }
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < m; j++) g[i][j] >>= 1;   // bit 1 (tomorrow) becomes the only bit
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) out.append((char) ('0' + g[i][j]));
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
