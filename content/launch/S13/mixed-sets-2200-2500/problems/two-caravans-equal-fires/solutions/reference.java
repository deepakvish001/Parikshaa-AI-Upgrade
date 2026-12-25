import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    static long countCamps(int A, int B) {
        int top = Math.min(A, B);
        int[] mu = new int[top + 1];
        Arrays.fill(mu, 1);
        boolean[] done = new boolean[top + 1];
        for (int p = 2; p <= top; p++) {
            if (done[p]) continue;
            for (int x = p; x <= top; x += p) {
                done[x] = true;
                mu[x] = -mu[x];
            }
            for (long x = (long) p * p; x <= top; x += (long) p * p) mu[(int) x] = 0;
        }
        long total = 0;
        for (int g = 1; g <= top && g * g <= A + B; g++) {
            long here = 0;
            for (int d = 1; d <= top / g; d++) {
                if (mu[d] == 0) continue;
                long u = A / g / d, v = B / g / d, step = g / common(g, d);
                long rest = u % step, over = v % step;
                long pairs = u / step * v + rest * (v / step);
                if (rest + over >= step) pairs += rest + over - step + 1;
                here += mu[d] * pairs;
            }
            total += here;  // viz: size
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int A = in.nextInt(), B = in.nextInt();
        System.out.println(countCamps(A, B));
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
