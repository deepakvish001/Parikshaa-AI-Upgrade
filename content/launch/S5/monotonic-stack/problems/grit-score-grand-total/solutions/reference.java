import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // grit(l..r) = min(a[l..r]) * sum(a[l..r]). Each stretch is owned by its LEFTMOST minimum i:
    // l in (L, i] with L = previous index with a <= a[i], r in [i, R) with R = next index with a < a[i].
    // sum over those stretches of sum(a[l..r]) = (i - L) * (Q[R+1] - Q[i+1]) - (R - i) * (Q[i+1] - Q[L+1]),
    // with P = prefix sums of a and Q = prefix sums of P, all modulo MOD (differences made non-negative).
    static long totalGrit(int[] a) {
        int n = a.length;
        long[] P = new long[n + 1], Q = new long[n + 2];
        for (int k = 0; k < n; k++) P[k + 1] = (P[k] + a[k]) % MOD;
        for (int k = 0; k <= n; k++) Q[k + 1] = (Q[k] + P[k]) % MOD;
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
            long plus = (Q[R + 1] - Q[i + 1] + MOD) % MOD;
            long minus = (Q[i + 1] - Q[L + 1] + MOD) % MOD;
            long share = ((long) (i - L) * plus % MOD - (long) (R - i) * minus % MOD + MOD) % MOD;  // viz: share
            total = (total + a[i] * share) % MOD;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(totalGrit(a));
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
