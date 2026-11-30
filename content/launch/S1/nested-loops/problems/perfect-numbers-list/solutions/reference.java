import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                            // viz: read
        StringBuilder sb = new StringBuilder();
        int count = 0;
        for (int x = 2; x <= n; x++) {
            int total = 1;
            for (int d = 2; d * d <= x; d++) {
                if (x % d == 0) {
                    total += d;
                    if (d != x / d) {
                        total += x / d;
                    }
                }
            }
            if (total == x) {
                if (count > 0) {
                    sb.append(" ");
                }
                sb.append(x);                            // viz: found
                count++;
            }
        }
        if (count == 0) {                                // viz: done
            sb.append("NONE");
        }
        System.out.println(sb);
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
