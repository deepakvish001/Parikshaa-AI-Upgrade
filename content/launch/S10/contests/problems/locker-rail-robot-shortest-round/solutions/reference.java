import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long expectedWalk(int n, long s, long[] x, int[] p) {
        long inv = 1, base = 100, e = M - 2;
        while (e > 0) {
            if ((e & 1) == 1) inv = inv * base % M;
            base = base * base % M;
            e >>= 1;
        }
        long[][] far = new long[n][];
        for (int i = 0; i < n; i++) far[i] = new long[] {Math.abs(x[i] - s), x[i] > s ? 1 : 0, p[i]};
        Arrays.sort(far, (a, b) -> Long.compare(b[0], a[0]));
        long[] none = {1, 1};
        long total = 0;
        for (int i = 0; i < n; i++) {
            int side = (int) far[i][1];
            none[side] = none[side] * (100 - far[i][2]) % M * inv % M;
            long below = i + 1 < n ? far[i + 1][0] : 0;
            long left = (1 - none[0] + M) % M;
            long right = (1 - none[1] + M) % M;
            long sum = (left + right + left * right) % M;
            total = (total + (far[i][0] - below) % M * sum) % M;  // viz: piece
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        long[] x = new long[n];
        int[] p = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            p[i] = in.nextInt();
        }
        System.out.println(expectedWalk(n, s, x, p));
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
