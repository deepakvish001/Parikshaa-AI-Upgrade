import java.io.*;
import java.util.*;

public class Main {
    // Bug: compares with the entry written 3 places back instead of 2, so it keeps up to 3 copies
    // of each card number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        int w = 0;
        for (int i = 0; i < n; i++) {
            if (w < 3 || c[i] != c[w - 3]) {
                c[w] = c[i];
                w++;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(w).append('\n');
        for (int i = 0; i < w; i++) {
            if (i > 0) out.append(' ');
            out.append(c[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}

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
