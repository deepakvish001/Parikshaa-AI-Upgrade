import java.io.*;
import java.util.*;

public class Main {
    // Return the number of fixable stretches.
    static long countStretches(String s, String t) {
        long[] seen = {1, 0, 0, 0};
        long total = 0;
        int state = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) != t.charAt(i)) state ^= 1 << (i % 3);
            int key = Math.min(state, state ^ 7);
            total += seen[key];  // viz: add
            seen[key]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        String t = in.next();
        System.out.println(countStretches(s, t));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
