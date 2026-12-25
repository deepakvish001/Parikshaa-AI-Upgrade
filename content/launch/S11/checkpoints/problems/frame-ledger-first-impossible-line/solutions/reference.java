import java.io.*;
import java.util.*;

public class Main {
    static int[] par, sign, size;
    static long[] off;

    static int find(int x) {
        if (par[x] == x) return x;
        int p = par[x], root = find(p);
        if (p != root) {
            off[x] += sign[x] * off[p];
            sign[x] *= sign[p];
            par[x] = root;
        }
        return root;
    }

    static int firstBadLine(int n, int m, long[][] lines) {
        long far = 4000000000000000L;
        par = new int[n + 1];
        sign = new int[n + 1];
        size = new int[n + 1];
        off = new long[n + 1];
        long[] low = new long[n + 1], high = new long[n + 1];
        for (int i = 0; i <= n; i++) {
            par[i] = i;
            sign[i] = 1;
            size[i] = 1;
            high[i] = far;
        }
        for (int i = 0; i < m; i++) {
            int u = (int) lines[i][0], v = (int) lines[i][1];
            int ru = find(u), rv = find(v);
            int a = sign[u], c = sign[v];
            long rest = lines[i][2] - off[u] - off[v];  // viz: line
            if (ru == rv) {
                if (a + c == 0) {
                    if (rest != 0) return i + 1;
                } else {
                    if (rest % 2 != 0) return i + 1;
                    long z = rest / (a + c);
                    if (z < low[ru] || z > high[ru]) return i + 1;
                    low[ru] = high[ru] = z;  // viz: fix
                }
                continue;
            }
            int s = -a * c;
            long d = c * rest, lo, hi;
            if (s == 1) {
                lo = low[rv] - d;
                hi = high[rv] - d;
            } else {
                lo = d - high[rv];
                hi = d - low[rv];
            }
            lo = Math.max(lo, low[ru]);
            hi = Math.min(hi, high[ru]);
            if (lo > hi) return i + 1;
            if (size[ru] >= size[rv]) {
                par[rv] = ru;
                sign[rv] = s;
                off[rv] = d;
                low[ru] = lo; high[ru] = hi;  // viz: join
                size[ru] += size[rv];
            } else {
                par[ru] = rv;
                sign[ru] = s;
                off[ru] = -s * d;
                low[rv] = s == 1 ? lo + d : d - hi;
                high[rv] = s == 1 ? hi + d : d - lo;
                size[rv] += size[ru];
            }
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] lines = new long[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) lines[i][j] = in.nextLong();
        System.out.println(firstBadLine(n, m, lines));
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
