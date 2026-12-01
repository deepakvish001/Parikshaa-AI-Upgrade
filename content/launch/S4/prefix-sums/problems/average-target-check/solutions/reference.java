import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n + 1], pre = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // pre[i] = a[1] + ... + a[i]; pre[0] = 0 stands for "no days".
        for (int i = 1; i <= n; i++) {
            pre[i] = pre[i - 1] + a[i];   // viz: pre
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long k = in.nextLong();   // long: k * length can reach 2 * 10^13
            long total = pre[r] - pre[l - 1];
            long need = k * (r - l + 1);
            out.append(total >= need ? "YES\n" : "NO\n");   // viz: ask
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
