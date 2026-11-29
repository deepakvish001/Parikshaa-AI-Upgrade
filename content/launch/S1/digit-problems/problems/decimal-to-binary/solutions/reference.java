import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long n = in.nextLong();             // viz: read
        // find the biggest power of 2 that is not more than n (for n = 0 it stays 1)
        long p = 1;
        while (p <= n / 2) {                // same as p * 2 <= n, but p * 2 can never overflow
            p = p * 2;                      // viz: power
        }
        // print the binary digits from the biggest place down to the place 1
        while (p > 0) {
            long d = n / p;                 // viz: digit
            System.out.print(d);
            n = n % p;                      // viz: rest
            p = p / 2;
        }
        System.out.println();               // viz: done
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
