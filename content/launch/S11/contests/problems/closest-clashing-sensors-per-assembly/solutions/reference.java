import java.io.*;
import java.util.*;

public class Main {
    static final int NONE = 1000000000;
    static int[] left = new int[2000000], right = new int[2000000], low = new int[2000000];
    static int used = 0;

    static int insert(int id, int lo, int hi, int pos, int d) {
        if (id == 0) {
            id = ++used;
            low[id] = NONE;
        }
        low[id] = Math.min(low[id], d);
        if (lo == hi) return id;
        int mid = (lo + hi) / 2;
        if (pos <= mid) left[id] = insert(left[id], lo, mid, pos, d);
        else right[id] = insert(right[id], mid + 1, hi, pos, d);
        return id;
    }

    static int lowest(int id, int lo, int hi, int from, int to) {
        if (id == 0 || to < lo || hi < from) return NONE;
        if (from <= lo && hi <= to) return low[id];
        int mid = (lo + hi) / 2;
        return Math.min(lowest(left[id], lo, mid, from, to), lowest(right[id], mid + 1, hi, from, to));
    }

    static int join(int a, int b) {
        if (a == 0 || b == 0) return a + b;
        low[a] = Math.min(low[a], low[b]);
        left[a] = join(left[a], left[b]);
        right[a] = join(right[a], right[b]);
        return a;
    }

    static int lower(int[] vals, int size, long x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (vals[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // f[1..n] are the frequencies and parent[2..n] the parents. Return the values of modules 1..n.
    static int[] closestClash(int n, int k, int[] f, int[] parent) {
        int[] sorted = Arrays.copyOfRange(f, 1, n + 1);
        Arrays.sort(sorted);
        int[] vals = new int[n];
        int size = 0;
        for (int v : sorted) if (size == 0 || vals[size - 1] != v) vals[size++] = v;
        int[] depth = new int[n + 1], rankOf = new int[n + 1], from = new int[n + 1], to = new int[n + 1];
        for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
        for (int v = 1; v <= n; v++) {
            long code = f[v];
            rankOf[v] = lower(vals, size, code);
            from[v] = lower(vals, size, code - k);
            to[v] = lower(vals, size, code + k + 1) - 1;
        }
        int[] best = new int[n + 1], root = new int[n + 1];
        Arrays.fill(best, NONE);
        int[] head = new int[n + 1], tail = new int[n + 1], count = new int[n + 1], next = new int[n + 1];
        for (int v = n; v >= 1; v--) {
            int own = lowest(root[v], 0, size - 1, from[v], to[v]);
            if (own < NONE) best[v] = Math.min(best[v], own - depth[v]);
            root[v] = insert(root[v], 0, size - 1, rankOf[v], depth[v]);
            next[v] = head[v];
            head[v] = v;
            if (count[v] == 0) tail[v] = v;
            count[v]++;
            int p = parent[v];
            if (p == 0) continue;
            if (count[p] < count[v]) {
                int s = head[p]; head[p] = head[v]; head[v] = s;
                s = tail[p]; tail[p] = tail[v]; tail[v] = s;
                s = count[p]; count[p] = count[v]; count[v] = s;
                s = root[p]; root[p] = root[v]; root[v] = s;
            }
            int value = Math.min(best[p], best[v]);
            for (int x = head[v]; x != 0; x = next[x]) {
                int other = lowest(root[p], 0, size - 1, from[x], to[x]);
                if (other < NONE) value = Math.min(value, depth[x] + other - 2 * depth[p]);
            }
            best[p] = value;  // viz: merge
            root[p] = join(root[p], root[v]);
            if (count[v] > 0) {
                if (count[p] == 0) head[p] = head[v];
                else next[tail[p]] = head[v];
                tail[p] = tail[v];
                count[p] += count[v];
            }
        }
        int[] answer = new int[n];
        for (int v = 1; v <= n; v++) answer[v - 1] = best[v] < NONE ? best[v] : -1;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] f = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) f[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : closestClash(n, k, f, parent)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
