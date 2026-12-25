import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to, up, pe, part, size;
    static boolean[] gone;
    static int total;

    static void graph(int n, int[] u, int[] v) {
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nxt = new int[2 * n];
        to = new int[2 * n];
        up = new int[n + 1];
        pe = new int[n + 1];
        part = new int[n + 1];
        size = new int[n + 1];
        gone = new boolean[n + 1];
        for (int e = 0; e < n - 1; e++) {
            to[2 * e] = v[e];
            nxt[2 * e] = head[u[e]];
            head[u[e]] = 2 * e;
            to[2 * e + 1] = u[e];
            nxt[2 * e + 1] = head[v[e]];
            head[v[e]] = 2 * e + 1;
        }
    }

    static void walk(int root, int parent) {
        up[root] = parent;
        part[0] = root;
        total = 1;
        for (int i = 0; i < total; i++) {
            int x = part[i];
            for (int k = head[x]; k >= 0; k = nxt[k]) {
                int y = to[k];
                if (y != up[x] && !gone[y]) {
                    up[y] = x;
                    pe[y] = k >> 1;
                    part[total++] = y;
                }
            }
        }
    }

    static int centreOf(int start) {
        walk(start, 0);
        for (int i = 0; i < total; i++) size[part[i]] = 1;
        for (int i = total - 1; i >= 0; i--) {
            int x = part[i];
            if (2 * size[x] >= total) return x;
            size[up[x]] += size[x];
        }
        return start;
    }
    static int upTo(int[] sorted, int size, int value) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] <= value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static long[] pipeLoads(int n, int k, int[] u, int[] v, int[] len) {
        graph(n, u, v);
        long[] load = new long[n - 1], have = new long[n + 1];
        int[] far = new int[n + 1], todo = new int[n + 1], order = new int[n + 1];
        int left = 0;
        todo[left++] = 1;
        while (left > 0) {
            int c = centreOf(todo[--left]);
            gone[c] = true;
            far[c] = 0;
            int[] every = new int[total];
            int all = 1;
            List<int[]> branches = new ArrayList<>(), sorted = new ArrayList<>();
            for (int q = head[c]; q >= 0; q = nxt[q]) {
                int b = to[q];
                if (gone[b]) continue;
                pe[b] = q >> 1;
                walk(b, c);
                int[] branch = Arrays.copyOf(part, total), own = new int[total];
                for (int j = 0; j < total; j++) {
                    int x = branch[j];
                    far[x] = far[up[x]] + len[pe[x]];
                    own[j] = far[x];
                    every[all++] = far[x];
                }
                Arrays.sort(own);
                branches.add(branch);
                sorted.add(own);
                todo[left++] = b;
            }
            Arrays.sort(every, 0, all);
            for (int t = 0; t < branches.size(); t++) {
                int[] branch = branches.get(t), own = sorted.get(t);
                for (int x : branch) have[x] = upTo(every, all, k - far[x]) - upTo(own, own.length, k - far[x]);
                for (int i = branch.length - 1; i >= 0; i--) {
                    int x = branch[i];
                    load[pe[x]] += have[x];  // viz: up
                    if (up[x] != c) have[up[x]] += have[x];
                }
            }
        }
        return load;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], len = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            len[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : pipeLoads(n, k, u, v, len)) out.append(x).append(' ');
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
