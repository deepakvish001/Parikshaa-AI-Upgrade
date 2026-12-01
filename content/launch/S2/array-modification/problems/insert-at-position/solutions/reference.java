import java.io.*;
import java.util.*;

public class Main {
    // a has one free box at the end. Open a hole at box p - 1 by shifting from the END,
    // so no value is overwritten before it has moved, then put x in the hole.
    static void insertAt(int[] a, int size, int p, int x) {
        int pos = p - 1;
        for (int i = size; i > pos; i--) {
            a[i] = a[i - 1];  // viz: shift
        }
        a[pos] = x;  // viz: place
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int p = in.nextInt();
        int x = in.nextInt();
        insertAt(a, n, p, x);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i <= n; i++) {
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
