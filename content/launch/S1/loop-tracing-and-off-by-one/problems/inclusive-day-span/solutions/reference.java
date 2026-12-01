import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int d1 = in.nextInt();
        int d2 = in.nextInt();                      // viz: read
        int count = 0;
        if (d2 >= d1) {
            for (int d = d1; d <= d2; d++) {        // both ends included
                count++;                            // viz: tick
            }
        } else {
            for (int d = d1; d <= 365; d++) {       // d1 up to the last day of the year
                count++;
            }
            for (int d = 1; d <= d2; d++) {         // then day 1 up to d2
                count++;
            }
        }
        System.out.println(count);                  // viz: show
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
