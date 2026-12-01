import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] a = new long[n + 1];   // a[1..n]
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        while (m-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long x = in.nextLong();
            // TODO: record the update "add x to shelves l..r"
        }
        // TODO: build what you need for the questions
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long ans = 0;   // TODO: the total stock of shelves l..r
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
