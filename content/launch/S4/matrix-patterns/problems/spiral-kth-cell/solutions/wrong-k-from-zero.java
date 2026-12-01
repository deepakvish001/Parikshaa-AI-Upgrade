import java.io.*;
import java.util.*;

// Mistake: counts the visits from 0 and checks "seen == k" before adding 1, so the 1st cell is
// visit 0 and the program prints the (k + 1)-th cell; for k = n * m it prints -1.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        int top = 0, bottom = n - 1, left = 0, right = m - 1;
        long seen = 0;
        int ans = -1;
        outer:
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) { if (seen == k) { ans = g[top][j]; break outer; } seen++; }
            top++;
            for (int i = top; i <= bottom; i++) { if (seen == k) { ans = g[i][right]; break outer; } seen++; }
            right--;
            if (top <= bottom) {
                for (int j = right; j >= left; j--) { if (seen == k) { ans = g[bottom][j]; break outer; } seen++; }
                bottom--;
            }
            if (left <= right) {
                for (int i = bottom; i >= top; i--) { if (seen == k) { ans = g[i][left]; break outer; } seen++; }
                left++;
            }
        }
        System.out.println(ans);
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
