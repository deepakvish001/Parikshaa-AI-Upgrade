import java.io.*;
import java.util.*;

public class Main {
    static final int P = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % P)
            if ((e & 1) == 1) r = r * b % P;
        return r;
    }

    static void ntt(int[] a, boolean back) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j |= bit;
            if (i < j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
        }
        int[] w = new int[n / 2 + 1];
        for (int half = 1; half < n; half *= 2) {
            long step = power(3, (P - 1) / (2 * half));
            if (back) step = power(step, P - 2);
            w[0] = 1;
            for (int i = 1; i < half; i++) w[i] = (int) (w[i - 1] * step % P);
            for (int s = 0; s < n; s += 2 * half)
                for (int i = 0; i < half; i++) {
                    int u = a[s + i], v = (int) ((long) a[s + half + i] * w[i] % P);
                    a[s + i] = u >= P - v ? u - (P - v) : u + v;
                    a[s + half + i] = u >= v ? u - v : u - v + P;
                }
        }
    }

    static int[] multiply(int[] x, int[] y) {
        if (x.length == 0 || y.length == 0) return new int[0];
        int out = x.length + y.length - 1, n = 1;
        if (x.length <= 40 || y.length <= 40) {
            int[] small = new int[out];
            for (int i = 0; i < x.length; i++)
                for (int j = 0; j < y.length; j++) small[i + j] = (int) ((small[i + j] + (long) x[i] * y[j]) % P);
            return small;
        }
        while (n < out) n *= 2;
        int[] a = Arrays.copyOf(x, n), b = Arrays.copyOf(y, n);
        ntt(a, false);
        ntt(b, false);
        long scale = power(n, P - 2);
        for (int i = 0; i < n; i++) a[i] = (int) ((long) a[i] * b[i] % P * scale % P);
        ntt(a, true);
        return Arrays.copyOf(a, out);
    }

    static int[][] solveRange(int[][] players, int low, int high) {
        if (high - low == 1) {
            int[] w = players[low];
            int[] doubled = new int[2 * w.length - 1];
            for (int r = 0; r < w.length; r++) doubled[2 * r] = w[r];
            return new int[][] {w, doubled};  // viz: one
        }
        int mid = (low + high) / 2;
        int[][] one = solveRange(players, low, mid);
        int[][] two = solveRange(players, mid, high);
        int[] left = multiply(one[1], two[0]);
        int[] right = multiply(one[0], two[1]);
        if (left.length < right.length) { int[] t = left; left = right; right = t; }
        for (int i = 0; i < right.length; i++) left[i] = (left[i] + right[i]) % P;
        return new int[][] {multiply(one[0], two[0]), left};  // viz: join
    }

    // players[i][r] is the number of ways player i scores r runs.
    static int[] captainTotals(int[][] players) {
        return solveRange(players, 0, players.length)[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] players = new int[n][];
        for (int i = 0; i < n; i++) {
            players[i] = new int[in.nextInt() + 1];
            for (int r = 0; r < players[i].length; r++) players[i][r] = in.nextInt();
        }
        int[] answer = captainTotals(players);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < answer.length; i++) out.append(i > 0 ? " " : "").append(answer[i]);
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
