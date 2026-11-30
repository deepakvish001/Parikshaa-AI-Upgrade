import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();                          // viz: read
        int steps = 0;
        while (n != 6174) {
            int big = 0;
            for (int d = 9; d >= 0; d--) {             // digits from 9 down to 0
                int c = 0;                             // how many of the 4 digits are d
                int m = n;
                for (int i = 0; i < 4; i++) {          // always 4 digits, so leading zeros count too
                    if (m % 10 == d) c++;
                    m /= 10;
                }
                for (int j = 0; j < c; j++) big = big * 10 + d;
            }
            int small = 0;
            for (int d = 0; d <= 9; d++) {             // digits from 0 up to 9
                int c = 0;
                int m = n;
                for (int i = 0; i < 4; i++) {
                    if (m % 10 == d) c++;
                    m /= 10;
                }
                for (int j = 0; j < c; j++) small = small * 10 + d;
            }
            n = big - small;
            steps++;                                   // viz: step
        }
        System.out.println(steps);                     // viz: answer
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
