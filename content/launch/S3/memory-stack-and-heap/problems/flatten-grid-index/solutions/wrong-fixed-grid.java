import java.io.*;
import java.util.*;

public class Main {
    // Bug: assumes both sides are at most 1000 and declares a fixed 1001 x 1001 grid.
    // r * c <= 2 * 10^5 still allows r = 2 * 10^5 or c = 2 * 10^5, so the index runs out of the array.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int r = Integer.parseInt(st.nextToken()), c = Integer.parseInt(st.nextToken());
        int[][] grid = new int[1001][1001];
        for (int i = 1; i <= r; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 1; j <= c; j++) grid[i][j] = Integer.parseInt(st.nextToken());
        }
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            st = new StringTokenizer(br.readLine());
            int i = Integer.parseInt(st.nextToken()), j = Integer.parseInt(st.nextToken());
            out.append(grid[i][j]).append('\n');
        }
        System.out.print(out);
    }
}
