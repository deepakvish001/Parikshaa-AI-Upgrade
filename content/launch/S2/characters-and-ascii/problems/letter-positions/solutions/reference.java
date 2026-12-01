import java.io.*;
import java.util.*;

public class Main {
    // Each group counts from its own first letter: 'a' or 'A' is 1, 'z' or 'Z' is 26.
    static int positionOf(char c) {
        if (c >= 'a' && c <= 'z') return c - 'a' + 1;
        return c - 'A' + 1;
    }

    static int[] letterPositions(String s) {
        int[] res = new int[s.length()];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            int p = positionOf(c);
            res[i] = p;  // viz: pos
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[] res = letterPositions(s);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            if (i > 0) out.append(' ');
            out.append(res[i]);
        }
        System.out.println(out);
    }
}

// Reads input fast. You only call in.next() (one word), in.nextInt() or in.nextLong().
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
