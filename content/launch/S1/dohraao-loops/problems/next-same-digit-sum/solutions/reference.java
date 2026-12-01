import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                          // viz: read
        int target = 0;
        int x = n;                                     // a copy: the digit loop destroys it
        while (x > 0) {
            target += x % 10;
            x /= 10;
        }
        int m = n + 1;                                 // viz: target
        while (true) {
            int s = 0;
            x = m;                                     // a copy of m, so m itself stays safe
            while (x > 0) {
                s += x % 10;
                x /= 10;
            }
            if (s == target) {                         // viz: check
                break;
            }
            m++;
        }
        System.out.println(m);                         // viz: answer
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
