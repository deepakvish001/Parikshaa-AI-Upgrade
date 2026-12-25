import java.io.*;
import java.util.*;

public class Main {
    static int[] knownPrices(int n, int[][] bills) {
        final int P = 10007;
        int[][] rows = new int[n][];
        int[] out = new int[bills.length];
        int known = 0;
        for (int k = 0; k < bills.length; k++) {
            int[] row = bills[k].clone();
            for (int c = 0; c < n; c++) {
                if (rows[c] == null || row[c] == 0) continue;
                int f = P - row[c];
                for (int j = 0; j <= n; j++) row[j] = (row[j] + f * rows[c][j]) % P;
            }
            int pivot = 0;
            while (pivot < n && row[pivot] == 0) pivot++;
            if (pivot == n) {
                out[k] = row[n] != 0 ? -1 : known;
                continue;
            }
            int inv = 1;
            for (int b = row[pivot], e = P - 2; e > 0; e >>= 1, b = b * b % P)
                if ((e & 1) == 1) inv = inv * b % P;
            for (int j = 0; j <= n; j++) row[j] = row[j] * inv % P;
            for (int c = 0; c < n; c++) {
                if (rows[c] == null || rows[c][pivot] == 0) continue;
                int f = P - rows[c][pivot];
                for (int j = 0; j <= n; j++) rows[c][j] = (rows[c][j] + f * row[j]) % P;  // viz: clean
            }
            rows[pivot] = row;
            known = 0;
            for (int c = 0; c < n; c++) {
                if (rows[c] == null) continue;
                int nonzero = 0;
                for (int j = 0; j < n; j++) if (rows[c][j] != 0) nonzero++;
                if (nonzero == 1) known++;
            }
            out[k] = known;  // viz: report
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] bills = new int[m][n + 1];
        for (int[] bill : bills)
            for (int j = 0; j <= n; j++) bill[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : knownPrices(n, bills)) sb.append(x).append(' ');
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
