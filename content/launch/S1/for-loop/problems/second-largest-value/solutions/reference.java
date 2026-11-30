import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                             // viz: read
        final int LOW = -1000000001;                      // smaller than every allowed reading
        int first = LOW;
        int second = LOW;
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();                         // viz: take
            if (x > first) {
                second = first;
                first = x;                                // viz: top
            } else if (x < first && x > second) {
                second = x;                               // viz: runner
            }
        }
        if (second == LOW) {
            System.out.println("NONE");
        } else {
            System.out.println(second);                   // viz: print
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
