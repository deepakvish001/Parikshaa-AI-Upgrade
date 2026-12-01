import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long a = in.nextLong();
        long b = in.nextLong();
        long c = in.nextLong();                                        // viz: read
        boolean valid = a + b > c && a + c > b && b + c > a;           // viz: valid
        String ans;
        if (!valid) {
            ans = "INVALID";
        } else if (a == b && b == c) {
            ans = "EQUILATERAL";
        } else if (a == b || b == c || a == c) {
            ans = "ISOSCELES";                                         // viz: rung
        } else {
            ans = "SCALENE";
        }
        System.out.println(ans);                                       // viz: print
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
