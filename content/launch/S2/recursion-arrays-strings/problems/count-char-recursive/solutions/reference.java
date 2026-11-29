import java.io.*;
import java.util.*;

public class Main {
    // How many times c appears in s[i ..]. Capital and small letters are different.
    static int countFrom(String s, int i, char c) {
        // Base case: i == n, nothing is left, so the count is 0.
        if (i == s.length()) {
            return 0;  // viz: base
        }
        int here = (s.charAt(i) == c) ? 1 : 0;  // viz: look
        // Leap of faith: countFrom(s, i + 1, c) counts c in the rest. Add this letter's 0 or 1.
        int rest = countFrom(s, i + 1, c);
        return here + rest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            char c = in.next().charAt(0);
            int total = countFrom(w, 0, c);
            out.append(total).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.next() for a word.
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
