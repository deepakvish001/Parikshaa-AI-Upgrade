import java.io.*;
import java.util.*;

public class Main {
    // Keep the first bulb of every run of one colour; every other bulb of the run is removed.
    static int makePretty(String s, StringBuilder kept) {
        int removed = 0;
        for (int i = 0; i < s.length(); i++) {
            if (i > 0 && s.charAt(i) == s.charAt(i - 1)) {
                removed++;  // viz: remove
            } else {
                kept.append(s.charAt(i));  // viz: keep
            }
        }
        return removed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            StringBuilder kept = new StringBuilder();  // a fresh string for every test
            int removed = makePretty(s, kept);
            out.append(removed).append(' ').append(kept).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
