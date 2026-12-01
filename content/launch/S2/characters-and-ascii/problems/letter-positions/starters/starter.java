import java.io.*;
import java.util.*;

public class Main {
    // Return the alphabet position of the letter c: 'a' or 'A' is 1, 'z' or 'Z' is 26.
    static int positionOf(char c) {
        // TODO: your code here
        return 0;
    }

    // Return the positionOf every letter of s, in order.
    static int[] letterPositions(String s) {
        int[] res = new int[s.length()];
        // TODO: your code here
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
