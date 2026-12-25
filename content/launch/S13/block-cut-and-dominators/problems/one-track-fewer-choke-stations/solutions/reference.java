import java.io.*;
import java.util.*;

public class Main {
    static int[] order, up, tin, low;

    // depth-first walk without recursion
    static void walk(int n, int[] a, int[] b, int root) {
        int m = a.length;
        int[] start = new int[n + 2];
        for (int i = 0; i < m; i++) {
            start[a[i]]++;
            start[b[i]]++;
        }
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        int[] near = new int[2 * m];
        for (int i = m - 1; i >= 0; i--) {
            near[--start[a[i]]] = b[i];
            near[--start[b[i]]] = a[i];
        }
        int[] pos = start.clone();
        int[] stack = new int[n + 1];
        order = new int[n];
        up = new int[n + 1];
        tin = new int[n + 1];
        int seen = 0, top = 0;
        order[seen++] = root;
        tin[root] = seen;
        stack[top++] = root;
        while (top > 0) {
            int v = stack[top - 1];
            if (pos[v] == start[v + 1]) {
                top--;
                continue;
            }
            int x = near[pos[v]++];
            if (tin[x] != 0) continue;
            order[seen++] = x;
            tin[x] = seen;
            up[x] = v;
            stack[top++] = x;
        }
        low = tin.clone();
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            for (int j = start[v]; j < start[v + 1]; j++) low[v] = Math.min(low[v], tin[near[j]]);
            if (up[v] != 0) low[up[v]] = Math.min(low[up[v]], low[v]);
        }
    }

    // w[1..n] are the loads, track i joins a[i] and b[i]. Return the smallest risk.
    static long leastRisk(int n, int[] w, int[] a, int[] b) {
        walk(n, a, b, 1);
        int[] block = new int[n + 1], parts = new int[n + 1];
        for (int i = 1; i < n; i++) {
            int v = order[i], p = up[v];
            parts[v]++;
            if (low[v] >= tin[p]) {
                block[v] = v;
                parts[p]++;
            } else {
                block[v] = block[p];
            }
        }
        long total = 0, best = 0;
        for (int v = 1; v <= n; v++) if (parts[v] >= 2) total += w[v];
        long[] first = new long[n + 1], second = new long[n + 1], inside = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i], c = block[v], p = up[v];
            long healed = parts[v] == 2 ? w[v] : 0;
            best = Math.max(best, healed + first[v] + second[v]);
            if (i == 0) break;
            long arm = healed + first[v];
            best = Math.max(best, inside[c] + arm);
            inside[c] = Math.max(inside[c], arm);  // viz: arm
            if (c == v) {
                if (inside[c] > first[p]) {
                    second[p] = first[p];
                    first[p] = inside[c];
                } else {
                    second[p] = Math.max(second[p], inside[c]);
                }
            }
        }
        return total - best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] w = new int[n + 1], a = new int[m], b = new int[m];
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(leastRisk(n, w, a, b));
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
