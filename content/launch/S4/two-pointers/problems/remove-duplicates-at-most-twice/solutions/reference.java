import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        // w = how many entries are kept so far; the kept entries are c[0..w-1]
        int w = 0;
        int dropped = 0;
        for (int i = 0; i < n; i++) {
            // keep c[i] unless the 2 entries written just before are already this card
            if (w < 2 || c[i] != c[w - 2]) {
                c[w] = c[i];
                w++;   // viz: keep
            } else {
                dropped++;   // viz: drop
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
