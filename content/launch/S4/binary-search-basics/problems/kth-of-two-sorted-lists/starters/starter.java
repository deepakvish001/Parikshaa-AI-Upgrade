import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] A = new long[n], B = new long[m];   // the two sorted rolls
        for (int i = 0; i < n; i++) A[i] = in.nextLong();
        for (int i = 0; i < m; i++) B[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int a = in.nextInt(), b = in.nextInt(), k = in.nextInt();
            long ans = 0;   // TODO: the k-th smallest of A[0..a-1] and B[0..b-1]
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
