import java.io.*;
import java.util.*;

public class Main {
    static long minRedrawTime(String s, long a, long b) {
        // An odd number of brackets can never be balanced.
        if (s.length() % 2 == 1) return -1;
        // All brackets look alike, so the stack of open brackets only needs its size.
        long waiting = 0;  // '(' on the stack, still waiting for a partner
        long lonely = 0;   // ')' that came when the stack was empty
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(') {
                waiting++;  // viz: open
            } else if (waiting > 0) {
                waiting--;  // viz: match
            } else {
                lonely++;  // viz: lonely
            }
        }
        // Left over: ")))...(((" . Half of each group is redrawn, rounded up. Up to 4 * 10^14: long.
        return b * ((lonely + 1) / 2) + a * ((waiting + 1) / 2);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            String s = in.next();
            out.append(minRedrawTime(s, a, b)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
