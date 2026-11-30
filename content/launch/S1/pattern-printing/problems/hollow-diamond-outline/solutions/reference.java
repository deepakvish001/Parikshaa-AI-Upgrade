import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                      // viz: read-n
        StringBuilder out = new StringBuilder();
        for (int r = 1; r <= 2 * n - 1; r++) {
            int i;
            if (r <= n) {
                i = r;
            } else {
                i = 2 * n - r;                     // viz: mirror
            }
            StringBuilder row = new StringBuilder();
            for (int j = 0; j < n - i; j++) row.append(' ');
            row.append('*');
            if (i > 1) {
                for (int j = 0; j < 2 * i - 3; j++) row.append(' ');
                row.append('*');                   // viz: right-edge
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
