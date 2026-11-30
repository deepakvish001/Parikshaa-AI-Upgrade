import java.io.*;
import java.util.*;

public class Main {
    // The 4 neighbours: up, down, left, right.
    static final int[] dr = {-1, 1, 0, 0};
    static final int[] dc = {0, 0, -1, 1};

    // A peak is strictly bigger than every neighbour it has. Missing neighbours are skipped.
    static int countPeaks(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int peaks = 0;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                boolean isPeak = true;
                for (int k = 0; k < 4; k++) {
                    int nr = r + dr[k];
                    int nc = c + dc[k];
                    if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                    if (g[nr][nc] >= g[r][c]) {
                        isPeak = false;  // viz: beaten
                        break;
                    }
                }
                if (isPeak) {
                    peaks++;  // viz: peak
                }
            }
        }
        return peaks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        System.out.println(countPeaks(g));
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
