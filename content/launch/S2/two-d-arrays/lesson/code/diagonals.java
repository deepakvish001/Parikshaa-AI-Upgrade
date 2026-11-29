import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();               // a square n x n board
        int[][] g = new int[n][n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) g[r][c] = in.nextInt();
        long mainDiag = 0, otherDiag = 0;
        for (int i = 0; i < n; i++) {
            mainDiag += g[i][i];            // top-left to bottom-right: r == c
            otherDiag += g[i][n - 1 - i];   // top-right to bottom-left: r + c == n - 1
        }
        System.out.println(mainDiag + " " + otherDiag);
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
}
