import java.io.*;
import java.util.*;

public class Main {
    static long smallestBill(int[] w) {
        int n = w.length;
        long[][] table = new long[n][n];
        for (int gap = 2; gap < n; gap++) {
            for (int i = 0; i + gap < n; i++) {
                int j = i + gap;
                long side = (long) w[i] * w[j];
                long best = Long.MAX_VALUE;
                for (int k = i + 1; k < j; k++) {
                    long total = table[i][k] + table[k][j] + side * w[k];
                    if (total < best) best = total;
                }
                table[i][j] = best;  // viz: run
            }
        }
        return table[0][n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(smallestBill(w));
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
