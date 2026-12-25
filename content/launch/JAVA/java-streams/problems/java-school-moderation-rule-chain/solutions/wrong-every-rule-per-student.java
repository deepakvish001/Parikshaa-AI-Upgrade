import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int q = in.nextInt();
        long[] a = new long[m];
        long[] b = new long[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long s = in.nextLong();
            for (int j = 0; j < m; j++) s = (a[j] * s + b[j]) % 1_000_000_007L;
            if (i > 0) out.append(' ');
            out.append(s);
        }
        System.out.println(out);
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
