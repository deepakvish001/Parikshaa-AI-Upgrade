import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int t = in.nextInt();                    // viz: read-t
        for (int tc = 1; tc <= t; tc++) {
            int n = in.nextInt();                // viz: read-n
            int best = 0;                        // viz: reset
            for (int i = 0; i < n; i++) {
                long x = in.nextLong();
                int s = 0;
                long v = x;
                while (v > 0) {
                    s += v % 10;
                    v /= 10;
                }
                if (s > best) {                  // viz: digits
                    best = s;                    // viz: better
                }
            }
            System.out.println(best);            // viz: print
        }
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
