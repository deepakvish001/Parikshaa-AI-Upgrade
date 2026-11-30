import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n + 1], T = new long[n + 1], best = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // T[i] = a[1] + ... + a[i]; best[i] = max(T[1], ..., T[i]). T[0] = 0 is not a day, so it
        // never enters the max: best[1] is T[1] itself.
        for (int i = 1; i <= n; i++) {
            T[i] = T[i - 1] + a[i];
            best[i] = (i == 1) ? T[i] : Math.max(best[i - 1], T[i]);   // viz: grow
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int r = in.nextInt();
            out.append(best[r]).append('\n');   // viz: ask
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
