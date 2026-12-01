import java.io.*;
import java.util.*;

public class Main {
    // Correct but too slow: it adds every update to every shelf of its range, one shelf at a time,
    // then adds up every question shelf by shelf. That is O((m + q) * n): about 10^10 steps for
    // 2 * 10^5 shelves and 5 * 10^4 updates and questions that each cover almost every shelf.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        while (m-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long x = in.nextLong();
            for (int i = l; i <= r; i++) a[i] += x;
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long total = 0;
            for (int i = l; i <= r; i++) total += a[i];
            out.append(total).append('\n');
        }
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
