import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] w = new long[n], t = new long[n];   // dish i is bit i of a mask
        for (int i = 0; i < n; i++) {
            w[i] = in.nextLong();
            t[i] = in.nextLong();
        }
        // TODO: prepare what you need from all 2^n packs here
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long cap = in.nextLong();
            long ans = 0;   // TODO: the best taste of a pack with weight <= cap
            out.append(ans).append('\n');
        }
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
