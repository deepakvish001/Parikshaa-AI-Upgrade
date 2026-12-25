import java.io.*;
import java.util.*;

public class Main {
    static int clamp(int x, int lo, int hi) {
        return Math.max(lo, Math.min(hi, x));
    }

    // boxes[i] is {d, lo, hi}; queries[j] is {l, r, v} with l, r 1-based. Return one voltage per query.
    static int[] finalVoltage(int[][] boxes, int[][] queries) {
        int n = boxes.length;
        int[][] d = new int[16][n], lo = new int[16][n], hi = new int[16][n];
        for (int i = 0; i < n; i++) {
            d[0][i] = boxes[i][0];
            lo[0][i] = boxes[i][1];
            hi[0][i] = boxes[i][2];
        }
        for (int k = 1; (1 << k) <= n; k++)
            for (int i = 0; i + (1 << k) <= n; i++) {
                int j = i + (1 << (k - 1));
                d[k][i] = d[k - 1][i] + d[k - 1][j];
                lo[k][i] = clamp(lo[k - 1][i] + d[k - 1][j], lo[k - 1][j], hi[k - 1][j]);
                hi[k][i] = clamp(hi[k - 1][i] + d[k - 1][j], lo[k - 1][j], hi[k - 1][j]);
            }
        int[] out = new int[queries.length];
        for (int t = 0; t < queries.length; t++) {
            int at = queries[t][0] - 1, left = queries[t][1] - queries[t][0] + 1, v = queries[t][2];
            while (left > 0) {
                int k = 31 - Integer.numberOfLeadingZeros(left);
                v = clamp(v + d[k][at], lo[k][at], hi[k][at]);
                at += 1 << k;
                left -= 1 << k;
            }
            out[t] = v;  // viz: ans
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] boxes = new int[n][3];
        int[][] queries = new int[q][3];
        for (int[] b : boxes)
            for (int i = 0; i < 3; i++) b[i] = in.nextInt();
        for (int[] t : queries)
            for (int i = 0; i < 3; i++) t[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : finalVoltage(boxes, queries)) sb.append(x).append('\n');
        System.out.print(sb);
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
