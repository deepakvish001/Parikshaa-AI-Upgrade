import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();               // viz: read
        int total = 0;                      // at most 10 x 9! = 3628800: an int is enough
        int t = n;                          // work on a copy: n is needed at the end
        while (t > 0) {
            int d = t % 10;                 // viz: digit
            int fact = 1;                   // d! = 1 x 2 x ... x d, and 0! = 1 (the loop below does not run)
            for (int i = 1; i <= d; i++) {
                fact = fact * i;
            }
            total = total + fact;           // viz: add
            t = t / 10;
        }
        System.out.println(total == n ? "YES" : "NO");     // viz: print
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
