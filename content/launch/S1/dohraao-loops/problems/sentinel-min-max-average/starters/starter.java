import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long x;            // the number just read: x = in.nextLong() reads the next one
        long total = 0;    // the sum of the trips before 1000001 (it can pass 2^31 - 1)
        long count = 0;    // how many trips came before 1000001
        long lo, hi;       // the smallest and the biggest trip: start them from the first trip
        // The read loop is your job.

        // yahan likho: read the first trip and start lo and hi from it; then, while x is not 1000001, add x to total, count it, update lo and hi, and read the next x; print lo, hi and total / count with exactly 2 decimals
        // for 2 decimals: System.out.printf("%d %d %.2f%n", lo, hi, (double) total / count);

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
