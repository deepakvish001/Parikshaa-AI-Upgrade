import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // w = the slot where the next box must stand; r = the slot we are reading.
        // Every slot from w to r - 1 is empty, so a[w] is 0 whenever w < r.
        int w = 0;
        long lifted = 0;
        for (int r = 0; r < n; r++) {
            if (a[r] != 0) {
                if (r != w) {
                    int t = a[w]; a[w] = a[r]; a[r] = t;
                    lifted++;  // viz: lift
                }
                w++;  // viz: keep
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n').append(lifted).append('\n');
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
