import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        final long MOD = 1000000007L;
        In in = new In();
        int n = in.nextInt();
        long a = 0;
        long b = 1;
        int i = 0;
        while (i < n) {
            long c = a + b;              // no % inside the loop: from F(93) on this passes 2^63 - 1 and wraps
            a = b;
            b = c;
            i++;
        }
        System.out.println(a % MOD);     // too late: a is already wrong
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
