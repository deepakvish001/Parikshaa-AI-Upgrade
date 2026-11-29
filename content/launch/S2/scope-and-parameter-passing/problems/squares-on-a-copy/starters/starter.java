import java.io.*;
import java.util.*;

public class Main {
    // Return a NEW array with the square of every value of a. Do not change a:
    // it is the caller's array.
    static long[] squaredCopy(long[] a) {
        long[] b = new long[a.length];
        // TODO: your code here
        return b;
    }

    static void appendLine(StringBuilder out, long[] v) {
        for (int i = 0; i < v.length; i++) {
            if (i > 0) out.append(' ');
            out.append(v[i]);
        }
        out.append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        appendLine(out, a);
        long[] b = squaredCopy(a);
        appendLine(out, b);
        appendLine(out, a);  // prove that a did not change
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
