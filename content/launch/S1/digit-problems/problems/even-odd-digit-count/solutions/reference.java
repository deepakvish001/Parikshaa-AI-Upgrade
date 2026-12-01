import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long n = in.nextLong();             // viz: read
        int even = 0, odd = 0;
        if (n == 0) {
            even = 1;                       // 0 is written as one digit 0, and 0 is even; the loop below would not run
        }
        while (n > 0) {
            long d = n % 10;                // viz: digit
            if (d % 2 == 0) {
                even++;                     // viz: even
            } else {
                odd++;                      // viz: odd
            }
            n = n / 10;                     // viz: cut
        }
        System.out.println(even + " " + odd);   // viz: print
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
