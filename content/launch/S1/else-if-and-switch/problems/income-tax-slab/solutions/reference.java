import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long x = in.nextLong();                           // viz: read
        long start, base, rate;
        if (x > 1000000) {                                // viz: ladder
            start = 1000000; base = 50000; rate = 20;     // slab 4: slabs 2 and 3 are full below it
        } else if (x > 700000) {
            start = 700000; base = 20000; rate = 10;      // slab 3: slab 2 is full below it
        } else if (x > 300000) {
            start = 300000; base = 0; rate = 5;           // slab 2
        } else {
            start = 0; base = 0; rate = 0;                // slab 1 is free
        }
        long tax = base + (x - start) * rate / 100;       // viz: tax
        System.out.println(tax);                          // viz: print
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
