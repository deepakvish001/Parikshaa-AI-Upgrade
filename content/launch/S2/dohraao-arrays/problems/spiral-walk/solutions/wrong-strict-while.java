import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop runs while top < bottom and left < right, so a last ring that is a single row,
    // a single column or a single cell is never walked.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++) {
            st = new StringTokenizer(br.readLine());
            for (int c = 0; c < m; c++) g[r][c] = Integer.parseInt(st.nextToken());
        }
        StringBuilder out = new StringBuilder();
        int top = 0, bottom = n - 1, left = 0, right = m - 1;
        while (top < bottom && left < right) {
            for (int c = left; c <= right; c++) out.append(g[top][c]).append(' ');
            top++;
            for (int r = top; r <= bottom; r++) out.append(g[r][right]).append(' ');
            right--;
            for (int c = right; c >= left; c--) out.append(g[bottom][c]).append(' ');
            bottom--;
            for (int r = bottom; r >= top; r--) out.append(g[r][left]).append(' ');
            left++;
        }
        System.out.println(out.toString().trim());
    }
}
