import java.io.*;
import java.util.*;

public class Main {
    // Wrong: shifts from the LEFT. a[pos + 1] = a[pos] overwrites a[pos + 1] before it has
    // moved, then that copy is copied again, so a[pos] fills every box after the hole.
    static void insertAt(int[] a, int size, int p, int x) {
        int pos = p - 1;
        for (int i = pos; i < size; i++) {
            a[i + 1] = a[i];
        }
        a[pos] = x;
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
