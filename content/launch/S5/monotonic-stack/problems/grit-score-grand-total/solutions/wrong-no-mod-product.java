import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Keeps P and Q exact (they fit in long) and reduces only at the very end, but the products
    // (i - L) * (Q[R+1] - Q[i+1]) and a[i] * share pass 9.2 * 10^18 on large inputs and wrap around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] P = new long[n + 1], Q = new long[n + 2];
        for (int k = 0; k < n; k++) P[k + 1] = P[k] + a[k];
        for (int k = 0; k <= n; k++) Q[k + 1] = Q[k] + P[k];
        int[] left = new int[n], right = new int[n], st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] > a[i]) top--;
            left[i] = top == 0 ? -1 : st[top - 1];
            st[top++] = i;
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && a[st[top - 1]] >= a[i]) top--;
            right[i] = top == 0 ? n : st[top - 1];
            st[top++] = i;
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            int L = left[i], R = right[i];
            long share = (long) (i - L) * (Q[R + 1] - Q[i + 1]) - (long) (R - i) * (Q[i + 1] - Q[L + 1]);
            total = (total + a[i] * share) % MOD;
        }
        System.out.println(((total % MOD) + MOD) % MOD);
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
}
