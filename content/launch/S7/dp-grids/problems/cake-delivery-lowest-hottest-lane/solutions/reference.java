import java.io.*;
import java.util.*;

public class Main {
    static int coolestPeak(int[][] temp) {
        int m = temp[0].length;
        int[] peak = new int[m];
        for (int c = 1; c < m; c++) peak[c] = 10000000;
        for (int[] row : temp) {
            for (int c = 0; c < m; c++) {
                int before = c > 0 ? Math.min(peak[c], peak[c - 1]) : peak[0];
                peak[c] = Math.max(row[c], before);  // viz: block
            }
        }
        return peak[m - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] temp = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) temp[i][j] = in.nextInt();
        System.out.println(coolestPeak(temp));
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
