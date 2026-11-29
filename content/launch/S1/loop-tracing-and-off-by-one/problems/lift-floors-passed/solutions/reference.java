import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int a = in.nextInt();
        int b = in.nextInt();                  // viz: read
        StringBuilder line = new StringBuilder();
        if (a <= b) {
            for (int f = a; f <= b; f++) {     // going up: a, a + 1, ..., b
                if (f != a) {
                    line.append(" ");
                }
                line.append(f);
            }
        } else {
            for (int f = a; f >= b; f--) {     // going down: a, a - 1, ..., b
                if (f != a) {
                    line.append(" ");
                }
                line.append(f);                // viz: down
            }
        }
        System.out.println(line);              // viz: print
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
