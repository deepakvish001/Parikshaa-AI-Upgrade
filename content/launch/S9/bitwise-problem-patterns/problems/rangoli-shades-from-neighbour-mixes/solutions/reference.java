import java.io.*;
import java.util.*;

public class Main {
    // d[i] is the XOR of shades i and i+1 (0-indexed). Return the n shades.
    static int[] restoreRow(int n, int[] d) {
        int[] row = new int[n];
        for (int i = 1; i < n; i++) row[i] = row[i - 1] ^ d[i - 1];  // viz: walk
        int first = 0;
        for (int bit = 0; bit < 30; bit++) {
            int ones = 0;
            for (int p : row) ones += (p >> bit) & 1;
            if (2 * ones > n) first |= 1 << bit;  // viz: bit
        }
        for (int i = 0; i < n; i++) row[i] ^= first;
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n - 1];
        for (int i = 0; i < n - 1; i++) d[i] = in.nextInt();
        int[] row = restoreRow(n, d);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(row[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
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
