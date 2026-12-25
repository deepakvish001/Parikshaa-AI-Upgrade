import java.io.*;
import java.util.*;

public class Main {
    static int[] head, to, link;
    static int edgeCount;
    static void arc(int u, int v) {
        if (edgeCount == to.length) {
            to = java.util.Arrays.copyOf(to, edgeCount * 2);
            link = java.util.Arrays.copyOf(link, edgeCount * 2);
        }
        to[edgeCount] = v;
        link[edgeCount] = head[u];
        head[u] = edgeCount++;
    }
    static void implies(int u, int v) {
        arc(u, v);
        arc(v ^ 1, u ^ 1);
    }
    static int lowerBound(int[] a, int key) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < key) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    // Return a string of '1' / '2', or null when there is no plan.
    static String planAnnouncements(int[] p, int[] q, int[] d) {
        int n = d.length, total = 2 * n;
        int[] begin = new int[total], finish = new int[total], order = new int[total], starts = new int[total], place = new int[total];
        long[] keys = new long[total];
        for (int i = 0; i < n; i++) {
            begin[2 * i] = p[i];
            begin[2 * i + 1] = q[i];
            finish[2 * i] = p[i] + d[i];
            finish[2 * i + 1] = q[i] + d[i];
        }
        for (int x = 0; x < total; x++) keys[x] = (long) begin[x] * total + x;
        java.util.Arrays.sort(keys);
        for (int k = 0; k < total; k++) {
            order[k] = (int) (keys[k] % total);
            starts[k] = begin[order[k]];
            place[order[k]] = k;
        }
        int size = 1;
        while (size < total) size *= 2;
        int count = total + 4 * size;
        head = new int[count];
        java.util.Arrays.fill(head, -1);
        to = new int[1 << 16];
        link = new int[1 << 16];
        edgeCount = 0;
        for (int node = 2; node < 2 * size; node++) implies(total + 2 * (node / 2), total + 2 * node);
        for (int k = 0; k < total; k++) implies(total + 2 * (size + k), order[k] ^ 1);
        for (int x = 0; x < total; x++) {
            int lo = lowerBound(starts, begin[x]), hi = lowerBound(starts, finish[x]);
            int cut = lo;  // viz: ban
            int[] skips = {Math.min(place[x], place[x ^ 1]), Math.max(place[x], place[x ^ 1]), hi};
            for (int skip : skips) {
                int left = cut + size, right = Math.min(skip, hi) + size;
                while (left < right) {
                    if ((left & 1) == 1) implies(x, total + 2 * left++);
                    if ((right & 1) == 1) implies(x, total + 2 * --right);
                    left /= 2;
                    right /= 2;
                }
                cut = Math.max(cut, skip + 1);
            }
        }
        int[] index = new int[count], low = new int[count], comp = new int[count], stk = new int[count], work = new int[count];
        int[] edge = head.clone();
        java.util.Arrays.fill(comp, -1);
        int timer = 0, parts = 0, top = 0, depth = 0;
        for (int root = 0; root < count; root++) {
            if (index[root] != 0) continue;
            index[root] = low[root] = ++timer;
            stk[top++] = root;
            work[depth++] = root;
            while (depth > 0) {
                int v = work[depth - 1];
                if (edge[v] >= 0) {
                    int u = to[edge[v]];
                    edge[v] = link[edge[v]];
                    if (index[u] == 0) {
                        index[u] = low[u] = ++timer;
                        stk[top++] = u;
                        work[depth++] = u;
                    } else if (comp[u] < 0) {
                        low[v] = Math.min(low[v], index[u]);
                    }
                    continue;
                }
                depth--;
                if (depth > 0) low[work[depth - 1]] = Math.min(low[work[depth - 1]], low[v]);
                if (low[v] == index[v]) {
                    int u;
                    do {
                        u = stk[--top];
                        comp[u] = parts;
                    } while (u != v);
                    parts++;
                }
            }
        }
        StringBuilder plan = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (comp[2 * i] == comp[2 * i + 1]) return null;
            plan.append(comp[2 * i] < comp[2 * i + 1] ? '1' : '2');
        }
        return plan.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n], q = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            q[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        String plan = planAnnouncements(p, q, d);
        if (plan == null) System.out.println("NO");
        else System.out.println("YES\n" + plan);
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
