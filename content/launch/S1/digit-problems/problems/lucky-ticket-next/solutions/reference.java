import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();
        int m = n;                          // viz: start
        boolean found = false;
        while (!found) {
            int left = m / 1000;
            int right = m % 1000;           // viz: split
            int sl = 0;
            int t = left;
            while (t > 0) {
                sl = sl + t % 10;
                t = t / 10;
            }
            int sr = 0;
            t = right;
            while (t > 0) {
                sr = sr + t % 10;
                t = t / 10;
            }
            if (sl == sr) {                 // viz: check
                found = true;               // viz: found
            } else {
                m = m + 1;                  // viz: next
            }
        }
        System.out.printf("%06d%n", m);     // viz: print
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
