import java.io.*;
import java.util.*;

public class Main {
    // a[0] b[0] a[1] b[1] ... while both words have letters, then the rest of the longer word.
    static String zigzagMerge(String a, String b) {
        int m = Math.min(a.length(), b.length());
        StringBuilder r = new StringBuilder();
        for (int i = 0; i < m; i++) {
            r.append(a.charAt(i));
            r.append(b.charAt(i));  // viz: pair
        }
        r.append(a, m, a.length());
        r.append(b, m, b.length());  // viz: tail
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next();
            String b = in.next();
            out.append(zigzagMerge(a, b)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you call in.nextInt() and in.next(), which returns the next word.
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
