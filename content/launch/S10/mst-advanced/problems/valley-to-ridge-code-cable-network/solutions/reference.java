import java.io.*;
import java.util.*;

public class Main {
    static int[] parentOf;

    static int root(int t) {
        while (parentOf[t] != t) t = parentOf[t] = parentOf[parentOf[t]];
        return t;
    }

    static class Side {
        long[] keys;
        int[] code, hut, bit, left, right, value, low, high;
        int count = 0;

        Side(int[] codes, int base) {
            int m = codes.length;
            keys = new long[m];
            for (int i = 0; i < m; i++) keys[i] = (long) codes[i] * 100000 + base + i;
            Arrays.sort(keys);
            code = new int[m];
            hut = new int[m];
            for (int i = 0; i < m; i++) {
                code[i] = (int) (keys[i] / 100000);
                hut[i] = (int) (keys[i] % 100000);
            }
            bit = new int[2 * m];
            left = new int[2 * m];
            right = new int[2 * m];
            value = new int[2 * m];
            low = new int[2 * m];
            high = new int[2 * m];
            build(0, m);
        }

        int build(int lo, int hi) {
            int differ = code[lo] ^ code[hi - 1], k = -1, a = 0, b = 0;
            if (differ != 0) {
                k = 31 - Integer.numberOfLeadingZeros(differ);
                int from = (code[lo] >> k | 1) << k, s = lo, e = hi;
                while (s < e) {
                    int mid = (s + e) / 2;
                    if (code[mid] < from) s = mid + 1;
                    else e = mid;
                }
                a = build(lo, s);
                b = build(s, hi);
            }
            bit[count] = k;
            left[count] = a;
            right[count] = b;
            value[count] = code[lo];
            low[count] = lo;
            high[count] = hi;
            return count++;
        }
    }

    // Return the smallest total cost of valley to ridge cables that connect all huts.
    static long xorCable(int p, int q, int[] x, int[] y) {
        Side[] sides = {new Side(x, 0), new Side(y, p)};
        int n = p + q, groups = n;
        parentOf = new int[n];
        for (int t = 0; t < n; t++) parentOf[t] = t;
        int[] comp = new int[n], best = new int[n], mate = new int[n];
        long total = 0;
        while (groups > 1) {
            for (int t = 0; t < n; t++) {
                comp[t] = root(t);
                mate[t] = -1;
            }
            for (int side = 0; side < 2; side++) {
                Side other = sides[1 - side], own = sides[side];
                int count = other.count;
                int[] mark = new int[count], first = new int[count], second = new int[count];
                for (int v = 0; v < count; v++) {
                    second[v] = -1;
                    if (other.bit[v] < 0) {
                        first[v] = other.hut[other.low[v]];
                        for (int k = other.low[v]; k < other.high[v] && second[v] < 0; k++)
                            if (comp[other.hut[k]] != comp[first[v]]) second[v] = other.hut[k];
                        mark[v] = second[v] < 0 ? comp[first[v]] : -1;
                    } else
                        mark[v] = mark[other.left[v]] == mark[other.right[v]] ? mark[other.left[v]] : -1;
                }
                int top = count - 1;
                for (int i = 0; i < own.code.length; i++) {
                    int code = own.code[i], g = comp[own.hut[i]], v = top;
                    if (mark[top] == g) continue;
                    while (other.bit[v] >= 0) {
                        int near = other.left[v], far = other.right[v];
                        if ((code >> other.bit[v] & 1) != 0) {
                            near = other.right[v];
                            far = other.left[v];
                        }
                        v = mark[near] == g ? far : near;
                    }
                    int cost = code ^ other.value[v];
                    if (mate[g] < 0 || cost < best[g]) {
                        best[g] = cost;
                        mate[g] = comp[first[v]] != g ? first[v] : second[v];
                    }
                }
            }
            for (int g = 0; g < n; g++)
                if (mate[g] >= 0) {
                    int a = root(g), b = root(mate[g]);
                    if (a != b) {
                        parentOf[a] = b;
                        total += best[g];  // viz: join
                        groups--;
                    }
                }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt(), q = in.nextInt();
        int[] x = new int[p], y = new int[q];
        for (int i = 0; i < p; i++) x[i] = in.nextInt();
        for (int j = 0; j < q; j++) y[j] = in.nextInt();
        System.out.println(xorCable(p, q, x, y));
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
