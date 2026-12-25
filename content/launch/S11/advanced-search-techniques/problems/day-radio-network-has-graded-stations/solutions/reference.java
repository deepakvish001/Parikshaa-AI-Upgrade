import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size;

    static int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    static int countIn(int[] row, int lo, int hi) {
        return below(row, hi + 1) - below(row, lo);
    }

    static int below(int[] row, int v) {
        int a = 0, b = row.length;
        while (a < b) {
            int mid = (a + b) / 2;
            if (row[mid] < v) a = mid + 1;
            else b = mid;
        }
        return a;
    }

    // links[d] = {u, v}, requests[j] = {u, lo, hi, k}, stations from 1. Return the days.
    static int[] firstDays(int[] h, int[][] links, int[][] requests) {
        int n = h.length, m = links.length, q = requests.length;
        parent = new int[n];
        size = new int[n];
        int[] nxt = new int[n], tail = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = tail[i] = i;
            size[i] = 1;
            nxt[i] = -1;
        }
        for (int[] link : links) {
            int a = find(link[0] - 1), b = find(link[1] - 1);
            if (a == b) continue;
            if (size[a] < size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            parent[b] = a;
            size[a] += size[b];
            nxt[tail[a]] = b;
            tail[a] = tail[b];
        }
        int base = 1;
        while (base < n) base *= 2;
        int[][] tree = new int[2 * base][0];
        int[] place = new int[n];
        int filled = 0;
        for (int root = 0; root < n; root++)
            if (find(root) == root)
                for (int x = root; x >= 0; x = nxt[x]) {
                    place[x] = filled;
                    tree[base + filled++] = new int[] {h[x]};
                }
        for (int i = base - 1; i > 0; i--) {
            int[] a = tree[2 * i], b = tree[2 * i + 1], c = new int[a.length + b.length];
            for (int x = 0, y = 0; x + y < c.length; ) {
                if (y == b.length || (x < a.length && a[x] <= b[y])) {
                    c[x + y] = a[x];
                    x++;
                } else {
                    c[x + y] = b[y];
                    y++;
                }
            }
            tree[i] = c;
        }
        int[] lo = new int[q], hi = new int[q], head = new int[m + 1], next = new int[q];
        Arrays.fill(hi, m + 1);
        while (true) {
            Arrays.fill(head, -1);
            boolean active = false;
            for (int j = 0; j < q; j++)
                if (lo[j] < hi[j]) {
                    int mid = (lo[j] + hi[j]) / 2;
                    next[j] = head[mid];
                    head[mid] = j;
                    active = true;
                }
            if (!active) break;
            for (int i = 0; i < n; i++) {
                parent[i] = i;
                size[i] = 1;
            }
            for (int day = 0; day <= m; day++) {
                if (day > 0) {
                    int a = find(links[day - 1][0] - 1), b = find(links[day - 1][1] - 1);
                    if (a != b) {
                        if (size[a] < size[b]) {
                            int t = a;
                            a = b;
                            b = t;
                        }
                        parent[b] = a;
                        size[a] += size[b];
                    }
                }
                for (int j = head[day]; j >= 0; j = next[j]) {
                    int[] w = requests[j];
                    int root = find(w[0] - 1), got = 0;
                    for (int a = place[root] + base, b = a + size[root]; a < b; a /= 2, b /= 2) {
                        if ((a & 1) == 1) got += countIn(tree[a++], w[1], w[2]);
                        if ((b & 1) == 1) got += countIn(tree[--b], w[1], w[2]);
                    }
                    if (got >= w[3]) hi[j] = day;  // viz: test
                    else lo[j] = day + 1;
                }
            }
        }
        for (int j = 0; j < q; j++)
            if (lo[j] > m) lo[j] = -1;
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[][] links = new int[m][2], requests = new int[q][4];
        for (int[] e : links) for (int i = 0; i < 2; i++) e[i] = in.nextInt();
        for (int[] e : requests) for (int i = 0; i < 4; i++) e[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int d : firstDays(h, links, requests)) sb.append(d).append('\n');
        System.out.print(sb);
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
