import java.io.*;
import java.util.*;

public class Main {
    static long[] P;

    static void add(ArrayDeque<Integer> q, long[] f, int j) {
        while (!q.isEmpty() && f[q.peekLast()] >= f[j]) q.pollLast();
        q.addLast(j);
    }

    static long least(ArrayDeque<Integer> q, long[] f, int i, long limit) {
        while (P[i - 1] - P[q.peekFirst()] > limit) q.pollFirst();
        return f[q.peekFirst()];
    }

    // w and v are 0-based lists of the n hours. Return the largest total pay.
    static long bestEarnings(int n, long E, long B, int[] w, int[] v) {
        P = new long[n + 1];
        for (int i = 0; i < n; i++) P[i + 1] = P[i] + w[i];
        long[] f0 = new long[n + 2], f1 = new long[n + 2];
        ArrayDeque<Integer> plain = new ArrayDeque<>(), kept = new ArrayDeque<>(), drink = new ArrayDeque<>();
        long total = 0;
        for (int x : v) total += x;
        for (int i = 1; i <= n + 1; i++) {
            add(plain, f0, i - 1);
            add(kept, f1, i - 1);
            add(drink, f0, i - 1);
            long here = i <= n ? v[i - 1] : 0;
            f0[i] = here + least(plain, f0, i, E);
            f1[i] = here + Math.min(least(kept, f1, i, E), least(drink, f0, i, B));  // viz: rest
        }
        return total - f1[n + 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long E = in.nextLong(), B = in.nextLong();
        int[] w = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(bestEarnings(n, E, B, w, v));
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
