import java.io.*;
import java.util.*;

public class Main {
    // a and the caller's array are the same boxes, so never write into a.
    // The squares go into a new array b, which is returned.
    static long[] squaredCopy(long[] a) {
        long[] b = new long[a.length];  // viz: made
        for (int i = 0; i < a.length; i++) {
            b[i] = a[i] * a[i];  // viz: square
        }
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
