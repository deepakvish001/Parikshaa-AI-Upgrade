import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++) {
            st = new StringTokenizer(br.readLine());
            for (int c = 0; c < m; c++) g[r][c] = Integer.parseInt(st.nextToken());
        }
        // Wrong: every max starts at 0 and column 0, not at the first value of the row.
        // A row of only negative scores then prints 0, a score nobody got, at column 1.
        StringBuilder out = new StringBuilder();
        int all = 0, allR = 0, allC = 0;
        for (int r = 0; r < n; r++) {
            int best = 0, bestC = 0;
            for (int c = 0; c < m; c++) {
                if (g[r][c] > best) {
                    best = g[r][c];
                    bestC = c;
                }
            }
            out.append(best).append(' ').append(bestC + 1).append('\n');
            if (best > all) {
                all = best;
                allR = r;
                allC = bestC;
            }
        }
        out.append(allR + 1).append(' ').append(allC + 1).append('\n');
        System.out.print(out);
    }
}
