import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int n = in.nextInt();
        int steps = 0;
        do {                                           // makes 1 step before it checks: 6174 gives 1, not 0
            int big = 0;
            for (int d = 9; d >= 0; d--) {
                int c = 0;
                int m = n;
                for (int i = 0; i < 4; i++) {
                    if (m % 10 == d) c++;
                    m /= 10;
                }
                for (int j = 0; j < c; j++) big = big * 10 + d;
            }
            int small = 0;
            for (int d = 0; d <= 9; d++) {
                int c = 0;
                int m = n;
                for (int i = 0; i < 4; i++) {
                    if (m % 10 == d) c++;
                    m /= 10;
                }
                for (int j = 0; j < c; j++) small = small * 10 + d;
            }
            n = big - small;
            steps++;
        } while (n != 6174);
        System.out.println(steps);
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
