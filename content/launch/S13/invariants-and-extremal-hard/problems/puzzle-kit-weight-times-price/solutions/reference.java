import java.io.*;
import java.util.*;

public class Main {
    static int n, k;
    static long P, Q;
    static int[] a, b;

    static long[] lowest(long x, long y) {
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (x * a[i] + y * b[i]) * n + i;
        Arrays.sort(keys);
        long[] kit = {P, Q};
        for (int j = 0; j < k; j++) {
            int i = (int) (keys[j] % n);
            kit[0] += a[i];
            kit[1] += b[i];
        }
        return kit;
    }

    // Return the smallest (P + sum of a) * (Q + sum of b) over k chosen puzzles.
    static long smallestProduct(int n, int k, long P, long Q, int[] a, int[] b) {
        Main.n = n;
        Main.k = k;
        Main.P = P;
        Main.Q = Q;
        Main.a = a;
        Main.b = b;
        long big = 30000000;
        long[] light = lowest(big, 1), cheap = lowest(1, big);
        long best = Math.min(light[0] * light[1], cheap[0] * cheap[1]);
        ArrayDeque<long[][]> todo = new ArrayDeque<>();
        todo.push(new long[][] {light, cheap});
        while (!todo.isEmpty()) {
            long[][] pair = todo.pop();
            long[] s = pair[0], t = pair[1];
            long x = s[1] - t[1], y = t[0] - s[0];
            long[] c = lowest(x, y);
            best = Math.min(best, c[0] * c[1]);  // viz: segment
            if (x * c[0] + y * c[1] < x * s[0] + y * s[1]) {
                todo.push(new long[][] {c, t});
                todo.push(new long[][] {s, c});
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long P = in.nextLong(), Q = in.nextLong();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        System.out.println(smallestProduct(n, k, P, Q, a, b));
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
