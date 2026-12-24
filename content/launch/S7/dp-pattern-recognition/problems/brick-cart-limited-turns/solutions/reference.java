import java.io.*;
import java.util.*;

public class Main {
    static int mostBricks(int[][] yard, int k) {
        final int none = -1000000000;
        int rows = yard.length, cols = yard[0].length;
        int[][] right = new int[cols][k + 1], down = new int[cols][k + 1];
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                int here = yard[i][j];
                if (i == 0 && j == 0) {
                    Arrays.fill(right[j], none);
                    Arrays.fill(down[j], none);
                    right[j][0] = down[j][0] = here;
                    continue;
                }
                int[] newRight = new int[k + 1], newDown = new int[k + 1];
                Arrays.fill(newRight, none);
                Arrays.fill(newDown, none);
                for (int t = 0; t <= k; t++) {
                    if (j > 0) newRight[t] = Math.max(right[j - 1][t], t > 0 ? down[j - 1][t - 1] : none) + here;
                    if (i > 0) newDown[t] = Math.max(down[j][t], t > 0 ? right[j][t - 1] : none) + here;
                }
                right[j] = newRight; down[j] = newDown;  // viz: cell
            }
        }
        int answer = -1;
        for (int t = 0; t <= k; t++) answer = Math.max(answer, Math.max(right[cols - 1][t], down[cols - 1][t]));
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), k = in.nextInt();
        int[][] yard = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) yard[i][j] = in.nextInt();
        System.out.println(mostBricks(yard, k));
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
