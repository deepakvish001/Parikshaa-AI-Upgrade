import java.io.*;
import java.util.*;

public class Main {
    // Change main's array a: a reading below lo becomes lo, a reading above hi
    // becomes hi. a points to main's boxes. Return nothing.
    static void clampAll(int[] a, int lo, int hi) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        clampAll(a, lo, hi);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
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
