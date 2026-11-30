import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                            // viz: read
        StringBuilder out = new StringBuilder();
        int found = 0;
        for (int a = 2; a <= n; a++) {
            int sa = 1;
            for (int d = 2; d * d <= a; d++) {
                if (a % d == 0) {
                    sa += d;
                    if (d != a / d) sa += a / d;
                }
            }
            int b = sa;
            if (a < b && b <= n) {
                int sb = 1;                              // viz: candidate
                for (int d = 2; d * d <= b; d++) {
                    if (b % d == 0) {
                        sb += d;
                        if (d != b / d) sb += b / d;
                    }
                }
                if (sb == a) {
                    out.append(a).append(" ").append(b).append("\n");   // viz: pair
                    found++;
                }
            }
        }
        if (found == 0) out.append("NONE\n");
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
