import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] f = new long[n + 1];   // f[i] = fare from stop i to stop i + 1, i = 1..n - 1
        for (int i = 1; i < n; i++) f[i] = in.nextLong();
        // TODO: prepare what you need from f here
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt();
            long b = in.nextLong();
            int r = 0;   // TODO: the farthest stop r >= l whose fare from l is at most b
            out.append(r).append('\n');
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
