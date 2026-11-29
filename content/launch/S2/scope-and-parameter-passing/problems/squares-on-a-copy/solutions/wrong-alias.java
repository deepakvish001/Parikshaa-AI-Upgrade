import java.io.*;
import java.util.*;

public class Main {
    // Wrong: long[] b = a copies only the arrow, not the boxes. b and a point to the
    // same array, so writing b[i] also changes the caller's readings.
    static long[] squaredCopy(long[] a) {
        long[] b = a;
        for (int i = 0; i < a.length; i++) {
            b[i] = a[i] * a[i];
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
        appendLine(out, a);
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
