import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the flag same is set to true once, before the row loop, so after the first bad row
    // every later row is counted as bad too.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++) {
            st = new StringTokenizer(br.readLine());
            for (int c = 0; c < m; c++) g[r][c] = Integer.parseInt(st.nextToken());
        }
        int count = 0;
        boolean same = true;
        for (int r = 0; r < n; r++) {
            for (int j = 0; j < m / 2; j++) {
                if (g[r][j] != g[r][m - 1 - j]) {
                    same = false;
                    break;
                }
            }
            if (same) count++;
        }
        System.out.println(count);
    }
}
