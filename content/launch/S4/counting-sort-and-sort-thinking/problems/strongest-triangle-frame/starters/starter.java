import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n], xs = new long[q];   // stick lengths, and the limit of each customer
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int k = 0; k < q; k++) xs[k] = in.nextLong();
        long[] ans = new long[q];
        // TODO: fill ans[k], the largest perimeter for customer k, or 0
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) out.append(ans[k]).append('\n');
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
