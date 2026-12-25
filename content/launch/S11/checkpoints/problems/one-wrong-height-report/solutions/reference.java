import java.io.*;
import java.util.*;

public class Main {
    // Report j (0-based) is a[j], b[j], d[j]. Return the 1-based numbers of the suspects in order.
    static int[] suspects(int n, int[] a, int[] b, int[] d) {
        int m = a.length;
        int[] head = new int[n + 1];
        int[] next = new int[2 * m];
        int[] edge = new int[2 * m];
        Arrays.fill(head, -1);
        int used = 0;
        for (int e = 0; e < m; e++) {
            edge[used] = e;
            next[used] = head[a[e]];
            head[a[e]] = used++;
            if (a[e] != b[e]) {
                edge[used] = e;
                next[used] = head[b[e]];
                head[b[e]] = used++;
            }
        }
        long[] height = new long[n + 1];
        int[] depth = new int[n + 1];
        int[] above = new int[n + 1];
        int[] pointer = head.clone();
        int[] order = new int[n];
        int[] stack = new int[n];
        boolean[] isTree = new boolean[m];
        Arrays.fill(depth, -1);
        Arrays.fill(above, -1);
        int count = 0;
        for (int root = 1; root <= n; root++) {
            if (depth[root] >= 0) continue;
            depth[root] = 0;
            order[count++] = root;
            int size = 0;
            stack[size++] = root;
            while (size > 0) {
                int u = stack[size - 1];
                if (pointer[u] < 0) {
                    size--;
                    continue;
                }
                int e = edge[pointer[u]];
                pointer[u] = next[pointer[u]];
                int v = a[e] + b[e] - u;
                if (depth[v] < 0) {
                    depth[v] = depth[u] + 1;
                    height[v] = height[u] + (a[e] == u ? d[e] : -d[e]);
                    above[v] = e;
                    isTree[e] = true;
                    order[count++] = v;
                    stack[size++] = v;
                }
            }
        }
        int[] wrong = new int[n + 1];
        int[] good = new int[n + 1];
        int bad = 0, firstBad = -1;
        long shift = 0;
        boolean same = true;
        for (int e = 0; e < m; e++) {
            if (isTree[e]) continue;
            int x = a[e], y = b[e];
            long error = d[e] - (height[y] - height[x]);  // viz: test
            int low = depth[x] >= depth[y] ? x : y;
            int high = x + y - low;
            if (error != 0) {
                long s = y == low ? error : -error;
                if (bad == 0) {
                    shift = s;
                    firstBad = e;
                } else if (s != shift) {
                    same = false;
                }
                bad++;
                wrong[low]++;
                wrong[high]--;
            } else {
                good[low]++;
                good[high]--;
            }
        }
        boolean[] chosen = new boolean[m];
        if (bad == 0) Arrays.fill(chosen, true);
        if (bad == 1) chosen[firstBad] = true;
        for (int i = count - 1; i >= 0; i--) {
            int v = order[i], e = above[v];
            if (e < 0) continue;
            int parent = a[e] + b[e] - v;
            wrong[parent] += wrong[v];
            good[parent] += good[v];
            if (bad > 0 && wrong[v] == bad && good[v] == 0 && same) chosen[e] = true;  // viz: cover
        }
        int total = 0;
        for (boolean c : chosen) total += c ? 1 : 0;
        int[] found = new int[total];
        for (int e = 0, k = 0; e < m; e++) {
            if (chosen[e]) found[k++] = e + 1;
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        int[] d = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        int[] found = suspects(n, a, b, d);
        StringBuilder out = new StringBuilder();
        out.append(found.length).append('\n');
        for (int i = 0; i < found.length; i++) out.append(i > 0 ? " " : "").append(found[i]);
        if (found.length > 0) out.append('\n');
        System.out.print(out);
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
