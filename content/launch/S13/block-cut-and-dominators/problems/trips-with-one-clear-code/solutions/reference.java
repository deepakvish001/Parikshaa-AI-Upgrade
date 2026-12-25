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

    // road i joins a[i] and b[i] with camera number c[i]. Return {pairs, sum of codes}.
    static long[] clearTrips(int n, int[] a, int[] b, int[] c) {
        walk(n, a, b, 1);
        int m = a.length;
        int[] above = new int[n + 1], code = new int[n + 1], block = new int[n + 1], group = new int[n + 1];
        boolean[] spoilt = new boolean[n + 1];
        for (int i = 0; i < m; i++) {
            if (up[a[i]] == b[i]) above[a[i]] = c[i];
            else if (up[b[i]] == a[i]) above[b[i]] = c[i];
        }
        for (int i = 1; i < n; i++) {
            int v = order[i], p = up[v];
            code[v] = code[p] ^ above[v];
            block[v] = low[v] >= tin[p] ? v : block[p];
        }
        for (int i = 0; i < m; i++) {
            if ((code[a[i]] ^ code[b[i]] ^ c[i]) != 0) spoilt[block[tin[a[i]] > tin[b[i]] ? a[i] : b[i]]] = true;
        }
        long[] size = new long[n + 1];
        group[1] = 1;
        size[1] = 1;
        for (int i = 1; i < n; i++) {
            int v = order[i];
            group[v] = spoilt[block[v]] ? v : group[up[v]];  // viz: group
            size[group[v]]++;
        }
        long pairs = 0, total = 0;
        for (long s : size) pairs += s * (s - 1) / 2;
        for (int bit = 0; bit < 20; bit++) {
            long[] ones = new long[n + 1];
            for (int v = 1; v <= n; v++) ones[group[v]] += code[v] >> bit & 1;
            for (int g = 1; g <= n; g++) total += (ones[g] * (size[g] - ones[g])) << bit;
        }
        return new long[] {pairs, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m], c = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        long[] answer = clearTrips(n, a, b, c);
        System.out.println(answer[0] + " " + answer[1]);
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
