import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        final int MOD = 1000000007;
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Bug: pre[i] * a[i] is an int * int, so it wraps around before the % MOD.
        int[] pre = new int[n + 1];
        pre[0] = 1;
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] * a[i] % MOD;
        int[] ans = new int[n];
        int suf = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] = pre[i] * suf % MOD;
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
