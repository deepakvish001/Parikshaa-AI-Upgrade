import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int t = in.nextInt();                          // viz: read-t
        while (t-- > 0) {
            long n = in.nextLong();
            long k = in.nextLong();                    // viz: read-case
            long steps = 0;                            // fresh for every case; can reach about 10^18
            while (n > 0) {
                long r = n % k;                        // presses of -1 to reach a multiple of k
                steps += r;
                n -= r;                                // viz: subtract
                if (n > 0) {
                    n /= k;
                    steps += 1;                        // viz: divide
                }
            }
            System.out.println(steps);                 // viz: answer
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
