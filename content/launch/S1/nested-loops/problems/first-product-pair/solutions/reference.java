import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();                            // viz: read
        boolean found = false;
        int ra = 0, rb = 0;
        for (int a = 1; a <= n; a++) {
            for (int b = a; b <= n; b++) {
                if (a * b == t) {
                    found = true;
                    ra = a;
                    rb = b;                              // viz: found
                    break;
                }
            }
            if (found) {
                break;                                   // viz: stop
            }
        }
        if (found) {
            System.out.println(ra + " " + rb);           // viz: print
        } else {
            System.out.println("NONE");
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
