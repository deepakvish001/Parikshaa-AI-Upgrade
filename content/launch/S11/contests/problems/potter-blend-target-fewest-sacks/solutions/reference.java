import java.io.*;
import java.util.*;

public class Main {
    static int upperSide(long[] d) {
        return d[1] > 0 || (d[1] == 0 && d[0] > 0) ? 0 : 1;
    }

    static int turn(long[] u, long[] v) {
        if (upperSide(u) != upperSide(v)) return upperSide(u) - upperSide(v);
        return Long.signum(u[1] * v[0] - u[0] * v[1]);
    }

    // Return the fewest sacks that can make the blend (X, Y), or -1.
    static int fewestSacks(long[] xs, long[] ys, long X, long Y) {
        long[][] all = new long[xs.length][];
        for (int i = 0; i < xs.length; i++) {
            long a = xs[i] - X, b = ys[i] - Y;
            if (a == 0 && b == 0) return 1;
            all[i] = new long[] {a, b};  // viz: look
        }
        Arrays.sort(all, Main::turn);
        long[][] dirs = new long[all.length][];
        int m = 0;
        for (long[] d : all)
            if (m == 0 || turn(dirs[m - 1], d) != 0) dirs[m++] = d;
        for (int i = 0; i < m; i++)
            if (Arrays.binarySearch(dirs, 0, m, new long[] {-dirs[i][0], -dirs[i][1]}, Main::turn) >= 0) return 2;
        for (int i = 0; i < m; i++) {
            long[] u = dirs[(i + m - 1) % m], v = dirs[i];
            if (u[0] * v[1] - u[1] * v[0] <= 0) return -1;  // viz: gap
        }
        return 3;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long X = in.nextLong();
        long Y = in.nextLong();
        long[] xs = new long[n];
        long[] ys = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        System.out.println(fewestSacks(xs, ys, X, Y));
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
