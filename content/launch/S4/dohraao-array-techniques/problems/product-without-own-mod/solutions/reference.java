import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        final long MOD = 1000000007L;
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] ans = new long[n];
        // pre[i] = a[0] * a[1] * ... * a[i - 1] mod MOD: every village to the left of i
        long[] pre = new long[n + 1];
        pre[0] = 1;
        for (int i = 0; i < n; i++) {
            pre[i + 1] = pre[i] * a[i] % MOD;   // viz: pre
        }
        // walk from the right; suf = product of every village to the right of i
        long suf = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] = pre[i] * suf % MOD;   // viz: ans
            suf = suf * a[i] % MOD;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(ans[i]);
        }
        System.out.println(out);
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
