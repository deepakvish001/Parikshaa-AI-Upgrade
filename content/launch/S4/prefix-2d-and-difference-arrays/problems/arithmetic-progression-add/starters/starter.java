import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        // TODO: prepare what you need for the rounds here
        for (int k = 0; k < m; k++) {
            int l = in.nextInt(), r = in.nextInt();
            // TODO: record the round l..r
        }
        long[] a = new long[n + 1];   // TODO: the laddoos of seats 1..n
        StringBuilder out = new StringBuilder();
        for (int j = 1; j <= n; j++) {
            out.append(a[j]).append(j < n ? ' ' : '\n');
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
