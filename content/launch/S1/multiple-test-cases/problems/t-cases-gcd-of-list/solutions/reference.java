import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int t = in.nextInt();                      // viz: read-t
        while (t-- > 0) {
            int n = in.nextInt();                  // viz: read-n
            long g = in.nextLong();                // fresh for every case: the first length
            for (int i = 1; i < n; i++) {
                long x = in.nextLong();
                long a = g, b = x;
                while (b > 0) {                    // Euclid: gcd(a, b) = gcd(b, a % b)
                    long r = a % b;
                    a = b;
                    b = r;
                }
                g = a;                             // viz: fold
            }
            System.out.println(g);                 // viz: answer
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
