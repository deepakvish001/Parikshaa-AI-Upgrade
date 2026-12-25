import java.io.*;
import java.util.*;

public class Main {
    static long exchangePairs(int n, int[] books, int[][] links) {
        final int top = 100000;
        int[] root = new int[n + 1], size = new int[n + 1], tail = new int[n + 1], nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) { root[i] = i; tail[i] = i; size[i] = 1; }
        Arrays.sort(links, (p, q) -> Integer.compare(q[2], p[2]));
        List<int[]> joins = new ArrayList<>();
        for (int[] e : links) {
            int a = e[0], b = e[1];
            while (root[a] != a) { root[a] = root[root[a]]; a = root[a]; }
            while (root[b] != b) { root[b] = root[root[b]]; b = root[b]; }
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            joins.add(new int[] {a, size[a], b, size[b], e[2]});  // viz: join
            nxt[tail[a]] = b;
            tail[a] = tail[b];
            root[b] = a;
            size[a] += size[b];
        }
        int first = 1;
        while (root[first] != first) first = root[first];
        int[] order = new int[n], pos = new int[n + 1];
        for (int x = first, k = 0; x != 0; x = nxt[x], k++) { pos[x] = k; order[k] = x; }
        int count = 0;
        for (int[] j : joins) count += 2 * j[3];
        int[] head = new int[n + 1], link = new int[count], lo = new int[count], hi = new int[count], sign = new int[count];
        Arrays.fill(head, -1);
        int made = 0;
        for (int[] j : joins) {
            int from = pos[j[0]], to = from + j[1];
            for (int k = pos[j[2]]; k < pos[j[2]] + j[3]; k++) {
                for (int side = 0; side < 2; side++) {
                    int at = side == 0 ? to : from;
                    lo[made] = Math.max(1, books[order[k]] - j[4]);
                    hi[made] = Math.min(top, books[order[k]] + j[4]);
                    sign[made] = side == 0 ? 1 : -1;
                    link[made] = head[at];
                    head[at] = made++;
                }
            }
        }
        int[] tree = new int[top + 1];
        long total = 0;
        for (int length = 0; length <= n; length++) {
            if (length > 0)
                for (int v = books[order[length - 1]]; v <= top; v += v & -v) tree[v]++;
            for (int ev = head[length]; ev >= 0; ev = link[ev]) {
                int fit = 0;
                for (int v = hi[ev]; v > 0; v &= v - 1) fit += tree[v];
                for (int v = lo[ev] - 1; v > 0; v &= v - 1) fit -= tree[v];
                total += sign[ev] * fit;  // viz: pair
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] books = new int[n + 1];
        for (int i = 1; i <= n; i++) books[i] = in.nextInt();
        int[][] links = new int[n - 1][3];
        for (int[] e : links)
            for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        System.out.println(exchangePairs(n, books, links));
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
