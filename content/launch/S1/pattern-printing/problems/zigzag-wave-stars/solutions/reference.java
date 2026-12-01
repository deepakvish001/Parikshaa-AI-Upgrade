import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                      // viz: read-n
        StringBuilder out = new StringBuilder();
        for (int r = 1; r <= 3; r++) {
            int last = 0;
            for (int j = 1; j <= n; j++) {
                int w;
                if (j % 4 == 2) w = 1;
                else if (j % 4 == 0) w = 3;
                else w = 2;
                if (w == r) last = j;
            }
            StringBuilder row = new StringBuilder(); // viz: last
            for (int j = 1; j <= last; j++) {
                int w;
                if (j % 4 == 2) w = 1;
                else if (j % 4 == 0) w = 3;
                else w = 2;
                if (w == r) row.append('*');
                else row.append(' ');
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
