import java.io.*;
import java.util.*;

public class Main {
    // The crate in slot i has label v[i] and must go to slot idx[i]. Change v in place.
    static void rearrange(int n, int[] v, int[] idx) {
        for (int i = 0; i < n; i++) {
            while (idx[i] != i) {
                int t = idx[i];
                int label = v[t];
                v[t] = v[i];
                v[i] = label;
                idx[i] = idx[t];
                idx[t] = t;  // viz: swap
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        int[] idx = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        for (int i = 0; i < n; i++) idx[i] = in.nextInt();
        rearrange(n, v, idx);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(v[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
