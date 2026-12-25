import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and reach[i] are for house i, 1..n. questions[i] = {u, v, c}.
    static int[] biggestOrder(int n, int[] parent, int[] reach, int[][] questions) {
        int[] values = Arrays.copyOfRange(reach, 1, n + 1);
        Arrays.sort(values);
        int m = 0;
        for (int i = 0; i < n; i++)
            if (i == 0 || values[i] != values[i - 1]) values[m++] = values[i];
        int top = m - 1, cap = n * 18 + 2, used = 1;
        int[] size = new int[n + 1], heavy = new int[n + 1], head = new int[n + 1], depth = new int[n + 1];
        int[] roots = new int[n + 1], left = new int[cap], right = new int[cap], count = new int[cap];
        Arrays.fill(size, 1);
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            size[p] += size[v];
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        }
        head[1] = 1;
        for (int v = 1; v <= n; v++) {
            int p = parent[v];
            if (v > 1) {
                head[v] = heavy[p] == v ? head[p] : v;
                depth[v] = depth[p] + 1;
            }
            int at = Arrays.binarySearch(values, 0, m, reach[v]);
            int old = roots[p], lo = 0, hi = top;
            roots[v] = used;
            while (true) {
                int node = used++;
                count[node] = count[old] + 1;
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (at <= mid) {
                    left[node] = used;
                    right[node] = right[old];
                    old = left[old];
                    hi = mid;
                } else {
                    left[node] = left[old];
                    right[node] = used;
                    old = right[old];
                    lo = mid + 1;
                }
            }
        }
        int[] out = new int[questions.length];
        for (int i = 0; i < questions.length; i++) {
            int u = questions[i][0], v = questions[i][1], c = questions[i][2];
            int x = u, y = v;
            while (head[x] != head[y]) {
                if (depth[head[x]] < depth[head[y]]) {
                    int s = x;
                    x = y;
                    y = s;
                }
                x = parent[head[x]];
            }
            int meet = depth[x] < depth[y] ? x : y;
            int a = roots[u], b = roots[v], d = roots[meet], e = roots[parent[meet]];
            int lo = 0, hi = top, above = 0, best = 0;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                int here = above + count[right[a]] + count[right[b]] - count[right[d]] - count[right[e]];
                int fit = values[mid + 1] / c;
                if (here <= fit) {
                    best = Math.max(best, here);
                    above = here;
                    a = left[a]; b = left[b]; d = left[d]; e = left[e]; hi = mid;  // viz: low
                } else {
                    best = Math.max(best, fit);
                    a = right[a]; b = right[b]; d = right[d]; e = right[e]; lo = mid + 1;  // viz: high
                }
            }
            int here = above + count[a] + count[b] - count[d] - count[e];
            out[i] = Math.max(best, Math.min(here, values[lo] / c));  // viz: done
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] reach = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) reach[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] questions = new int[q][3];
        for (int[] a : questions)
            for (int k = 0; k < 3; k++) a[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int h : biggestOrder(n, parent, reach, questions)) sb.append(h).append('\n');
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
