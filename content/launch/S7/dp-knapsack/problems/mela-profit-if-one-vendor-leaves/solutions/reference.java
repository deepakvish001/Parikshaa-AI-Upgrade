import java.io.*;
import java.util.*;

public class Main {
    static int[] bestWithout(int n, int W, int[] width, int[] fee) {
        int[][] before = new int[n + 1][W + 1];
        for (int i = 0; i < n; i++) {
            before[i + 1] = before[i].clone();
            for (int c = width[i]; c <= W; c++)
                before[i + 1][c] = Math.max(before[i][c], before[i][c - width[i]] + fee[i]);
        }
        int[] after = new int[W + 1], out = new int[n];
        for (int i = n - 1; i >= 0; i--) {
            int top = 0;
            for (int c = 0; c <= W; c++) top = Math.max(top, before[i][c] + after[W - c]);
            out[i] = top;  // viz: skip
            for (int c = W; c >= width[i]; c--) after[c] = Math.max(after[c], after[c - width[i]] + fee[i]);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int W = in.nextInt();
        int[] width = new int[n], fee = new int[n];
        for (int i = 0; i < n; i++) {
            width[i] = in.nextInt();
            fee[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : bestWithout(n, W, width, fee)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
