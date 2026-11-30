import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long n = in.nextLong();             // viz: read
        // pass 1: count the digits on a copy, because the loop destroys the number it works on
        long t = n;
        int k = 0;
        while (t > 0) {
            k++;
            t = t / 10;
        }
        // pass 2: add each digit to the power k, again on a fresh copy
        t = n;                              // viz: copy
        long total = 0;                     // 9 nines give 9 * 9^9 = 3486784401: more than an int holds
        while (t > 0) {
            long d = t % 10;
            long p = 1;
            for (int i = 0; i < k; i++) {
                p = p * d;                  // d to the power k by repeated multiplying, no Math.pow()
            }
            total = total + p;              // viz: add
            t = t / 10;
        }
        if (total == n) {
            System.out.println("YES");      // viz: print
        } else {
            System.out.println("NO");       // viz: print
        }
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
