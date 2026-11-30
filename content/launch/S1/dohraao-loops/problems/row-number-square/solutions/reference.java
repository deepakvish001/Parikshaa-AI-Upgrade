import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                    // viz: read
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= n; i++) {           // chart 1: every row is 1 2 ... n
            for (int j = 1; j <= n; j++) {
                sb.append(j);
                if (j < n) sb.append(' ');
            }
            sb.append('\n');                     // viz: row1
        }
        sb.append('\n');                         // viz: blank
        for (int i = 1; i <= n; i++) {           // chart 2: row i is i, n times
            for (int j = 1; j <= n; j++) {
                sb.append(i);
                if (j < n) sb.append(' ');
            }
            sb.append('\n');                     // viz: row2
        }
        System.out.print(sb);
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
