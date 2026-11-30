import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                      // viz: read-n
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            StringBuilder row = new StringBuilder();
            for (int j = 1; j <= n; j++) {
                int k = Math.min(Math.min(i, j), Math.min(n + 1 - i, n + 1 - j));
                int lo = k;
                int hi = n + 1 - k;
                int m = n - 2 * (k - 1);
                int s = n * n - m * m + 1;         // viz: ring
                int v;
                if (i == lo) {
                    v = s + (j - lo);
                } else if (j == hi) {
                    v = s + (m - 1) + (i - lo);
                } else if (i == hi) {
                    v = s + 2 * (m - 1) + (hi - j);
                } else {
                    v = s + 3 * (m - 1) + (hi - i);
                }
                if (j > 1) row.append(' ');        // viz: value
                row.append(v);
            }
            out.append(row).append('\n');          // viz: row
        }
        System.out.print(out);
    }
}

// Reads numbers and words from the input. You do not need to change it.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st = new StringTokenizer("");

    String next() {
        try {
            while (!st.hasMoreTokens()) {
                String line = br.readLine();
                if (line == null) return null;
                st = new StringTokenizer(line);
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return st.nextToken();
    }

    // The rest of the current line (or the next line, if this one is used up).
    String nextLine() {
        try {
            if (st.hasMoreTokens()) {
                String rest = st.nextToken("\n").trim();
                st = new StringTokenizer("");
                return rest;
            }
            return br.readLine();
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    int nextInt() { return Integer.parseInt(next()); }
    long nextLong() { return Long.parseLong(next()); }
    double nextDouble() { return Double.parseDouble(next()); }
}
