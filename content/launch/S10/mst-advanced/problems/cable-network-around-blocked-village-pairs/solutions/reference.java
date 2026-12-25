import java.io.*;
import java.util.*;

public class Main {
    static int[] parentOf;

    static int root(int t) {
        while (parentOf[t] != t) t = parentOf[t] = parentOf[parentOf[t]];
        return t;
    }

    // a[0] belongs to village 1. Return the smallest total cost, or -1.
    static long cableCost(int n, int k, int[] a, int[] x, int[] y) {
        long[] keys = new long[n];
        parentOf = new int[n + 1];
        for (int t = 1; t <= n; t++) {
            keys[t - 1] = (long) a[t - 1] * 100000 + t;
            parentOf[t] = t;
        }
        Arrays.sort(keys);
        int[] order = new int[n];
        for (int p = 0; p < n; p++) order[p] = (int) (keys[p] % 100000);
        int[] head = new int[n + 1], next = new int[2 * k], to = new int[2 * k];
        Arrays.fill(head, -1);
        for (int t = 0, e = 0; t < k; t++) {
            to[e] = y[t]; next[e] = head[x[t]]; head[x[t]] = e++;
            to[e] = x[t]; next[e] = head[y[t]]; head[y[t]] = e++;
        }
        int[] comp = new int[n], jump = new int[n], mark = new int[n + 1], mate = new int[n + 1];
        long[] best = new long[n + 1];
        long total = 0;
        int left = n - 1;
        while (left > 0) {
            for (int p = 0; p < n; p++) comp[p] = root(order[p]);
            jump[n - 1] = n;
            for (int p = n - 2; p >= 0; p--) jump[p] = comp[p + 1] != comp[p] ? p + 1 : jump[p + 1];
            Arrays.fill(best, Long.MAX_VALUE);
            for (int p = 0; p < n; p++) {
                int t = order[p], g = comp[p];
                for (int e = head[t]; e >= 0; e = next[e]) mark[to[e]] = t;
                int j = 0;
                while (j < n) {
                    if (comp[j] == g) j = jump[j];
                    else if (mark[order[j]] == t) j++;
                    else {
                        long cost = (long) a[t - 1] + a[order[j] - 1];
                        if (cost < best[g]) {
                            best[g] = cost;
                            mate[g] = order[j];
                        }
                        break;
                    }
                }
                for (int e = head[t]; e >= 0; e = next[e]) mark[to[e]] = 0;
            }
            boolean joined = false;
            for (int g = 1; g <= n; g++) {
                if (best[g] == Long.MAX_VALUE) continue;
                int r = root(g), s = root(mate[g]);
                if (r != s) {
                    parentOf[r] = s;
                    total += best[g];  // viz: join
                    left--;
                    joined = true;
                }
            }
            if (!joined) return -1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n], x = new int[k], y = new int[k];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < k; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(cableCost(n, k, a, x, y));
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
