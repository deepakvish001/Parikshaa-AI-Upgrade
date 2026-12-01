import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                            // viz: read
        int p, q = 0;
        for (p = 2; p <= n / 2; p++) {
            q = n - p;
            boolean pPrime = true;
            for (int d = 2; d * d <= p; d++) {
                if (p % d == 0) {
                    pPrime = false;                      // viz: p-divisor
                    break;
                }
            }
            if (!pPrime) {
                continue;
            }
            boolean qPrime = true;
            for (int d = 2; d * d <= q; d++) {
                if (q % d == 0) {
                    qPrime = false;                      // viz: q-divisor
                    break;
                }
            }
            if (qPrime) {
                break;                                   // viz: found
            }
        }
        System.out.println(p + " " + q);                 // viz: print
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
