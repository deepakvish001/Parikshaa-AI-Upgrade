import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                          // viz: read
        int count = 0;
        for (int x = 1; x <= n; x++) {
            int m = x;                                 // a copy: the bit loop destroys it
            int rev = 0;
            while (m > 0) {
                rev = rev * 2 + m % 2;                 // move the last bit of m to the end of rev
                m /= 2;
            }
            if (rev == x) {                            // viz: reversed
                count++;                               // viz: count
            }
        }
        System.out.println(count);                     // viz: answer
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
