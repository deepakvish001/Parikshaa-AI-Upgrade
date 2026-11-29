import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        long n = in.nextLong();         // viz: read
        int largest = 0;                // a digit is never below 0
        int smallest = 9;               // a digit is never above 9
        if (n == 0) {
            smallest = 0;               // 0 is one digit 0, but the loop below would not run for it
        }
        while (n > 0) {
            int d = (int) (n % 10);     // viz: digit
            if (d > largest) {
                largest = d;            // viz: big
            }
            if (d < smallest) {
                smallest = d;           // viz: small
            }
            n = n / 10;                 // viz: cut
        }
        System.out.println(largest + " " + smallest);   // viz: print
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
