import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long n = in.nextLong();             // viz: read
        int k = 0;                          // pass 1: count the digits, on a copy
        long t = n;
        while (t > 0) {
            k++;
            t = t / 10;                     // viz: count
        }
        long p = 1;                         // p = 10^(k-1), the place of the first digit
        for (int i = 1; i < k; i++) {
            p = p * 10;                     // viz: place
        }
        long ans;
        if (k == 1) {
            ans = n;                        // 1 digit: first and last are the same digit
        } else {
            long first = n / p;
            long last = n % 10;
            long middle = (n % p) / 10;                 // viz: parts
            ans = last * p + middle * 10 + first;       // viz: swap
        }
        System.out.println(ans);            // viz: print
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
