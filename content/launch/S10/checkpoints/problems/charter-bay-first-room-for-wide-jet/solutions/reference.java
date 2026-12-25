import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size, top, answer, left, right, dist, need;

    static int find(int v) {
        while (parent[v] != v) {
            parent[v] = parent[parent[v]];
            v = parent[v];
        }
        return v;
    }

    static int merge(int a, int b) {
        if (a < 0) return b;
        if (b < 0) return a;
        if (need[a] > need[b]) {
            int swap = a;
            a = b;
            b = swap;
        }
        right[a] = merge(right[a], b);
        if (left[a] < 0 || dist[left[a]] < dist[right[a]]) {
            int swap = left[a];
            left[a] = right[a];
            right[a] = swap;
        }
        dist[a] = right[a] < 0 ? 1 : dist[right[a]] + 1;
        return a;
    }

    static void openStand(boolean[] open, int v, int t) {
        open[v] = true;
        int root = v;
        for (int d = -1; d <= 1; d += 2) {
            if (!open[v + d]) continue;
            int other = find(v + d);
            if (size[other] > size[root]) {
                int swap = root;
                root = other;
                other = swap;
            }
            parent[other] = root;
            size[root] += size[other];
            top[root] = merge(top[root], top[other]);
        }
        while (top[root] >= 0 && need[top[root]] <= size[root]) {
            answer[top[root]] = t;
            top[root] = merge(left[top[root]], right[top[root]]);
        }
    }

    // s is the row at minute 0, a the departures, (x[j], k[j]) the questions. Return the minutes.
    static int[] firstRoom(String s, int[] a, int[] x, int[] k) {
        int n = s.length(), q = x.length;
        parent = new int[n + 2];
        size = new int[n + 2];
        top = new int[n + 2];
        answer = new int[q];
        left = new int[q];
        right = new int[q];
        dist = new int[q];
        need = k;
        boolean[] open = new boolean[n + 2];
        for (int v = 0; v < n + 2; v++) {
            parent[v] = v;
            size[v] = 1;
            top[v] = -1;
        }
        for (int j = 0; j < q; j++) {
            answer[j] = -1;
            left[j] = -1;
            right[j] = -1;
            dist[j] = 1;
            top[x[j]] = merge(top[x[j]], j);
        }
        for (int v = 1; v <= n; v++)
            if (s.charAt(v - 1) == '0') openStand(open, v, 0);  // viz: open
        for (int t = 1; t <= a.length; t++) openStand(open, a[t - 1], t);  // viz: leave
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        String s = in.next();
        int[] a = new int[m], x = new int[q], k = new int[q];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        for (int j = 0; j < q; j++) {
            x[j] = in.nextInt();
            k[j] = in.nextInt();
        }
        int[] answer = firstRoom(s, a, x, k);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) out.append(answer[j]).append(j + 1 < q ? ' ' : '\n');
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
