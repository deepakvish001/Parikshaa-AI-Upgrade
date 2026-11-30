import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long a = in.nextLong();
        long b = in.nextLong();                   // viz: read
        long bestX = a;
        int bestS = -1;
        for (long x = a; x <= b; x++) {
            long v = x;
            int s = 0;                            // viz: start
            while (v != 1) {
                if (v % 2 == 0) v /= 2;
                else v = 3 * v + 1;
                s++;
            }
            if (s > bestS) {
                bestX = x;
                bestS = s;                        // viz: better
            }
        }
        System.out.println(bestX + " " + bestS);  // viz: print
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
