import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder out = new StringBuilder();  // T(1), T(2), ... in the order they are found

    static long triangle(int k) {
        // Base case: a stack with 0 rows has 0 laddoos. It is not printed.
        if (k == 0) return 0;  // viz: base
        // Leap of faith: triangle(k - 1) returns T(k - 1) and has already printed T(1) .. T(k - 1).
        long before = triangle(k - 1);
        long t = before + k;
        if (out.length() > 0) out.append(' ');
        out.append(t);  // viz: row
        return t;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        triangle(n);
        System.out.println(out);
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
