import java.io.*;
import java.util.*;

public class Main {
    static int[] left, right, len, pre, suf, best;
    static int used;
    static int seenLen, seenSuf, seenBest;
    static void pull(int node) {
        int a = left[node], b = right[node];
        pre[node] = pre[a] == len[a] ? len[a] + pre[b] : pre[a];
        suf[node] = suf[b] == len[b] ? len[b] + suf[a] : suf[b];
        best[node] = Math.max(Math.max(best[a], best[b]), suf[a] + pre[b]);
    }
    static int build(int l, int r) {
        int node = used++;
        len[node] = r - l + 1;
        if (l < r) {
            int mid = (l + r) / 2;
            left[node] = build(l, mid);
            right[node] = build(mid + 1, r);
        }
        return node;
    }
    static int switchOn(int old, int l, int r, int at) {
        int node = used++;
        len[node] = len[old];
        if (l == r) {
            pre[node] = suf[node] = best[node] = 1;
            return node;
        }
        int mid = (l + r) / 2;
        left[node] = left[old];
        right[node] = right[old];
        if (at <= mid) left[node] = switchOn(left[old], l, mid, at);
        else right[node] = switchOn(right[old], mid + 1, r, at);
        pull(node);
        return node;
    }
    // adds the node to the run seen so far, from the left
    static void collect(int node, int l, int r, int a, int b) {
        if (b < l || r < a) return;
        if (a <= l && r <= b) {
            seenBest = Math.max(Math.max(seenBest, best[node]), seenSuf + pre[node]);
            seenSuf = suf[node] == len[node] ? len[node] + seenSuf : suf[node];
            seenLen += len[node];
            return;
        }
        int mid = (l + r) / 2;
        collect(left[node], l, mid, a, b);
        collect(right[node], mid + 1, r, a, b);
    }
    // tunnels[i] = {a, b} opens on day i + 1. questions[i] = {l, r, k}. Return one day for each question.
    static int[] firstDays(int n, int[][] tunnels, int[][] questions) {
        int[] parent = new int[n + 1], size = new int[n + 1], when = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int day = 1; day <= tunnels.length; day++) {
            int a = tunnels[day - 1][0], b = tunnels[day - 1][1];
            while (parent[a] != a) a = parent[a];
            while (parent[b] != b) b = parent[b];
            if (a == b) continue;
            if (size[a] < size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            parent[b] = a;
            when[b] = day;
            size[a] += size[b];
        }
        java.util.ArrayList<int[]> pairs = new java.util.ArrayList<>();
        for (int i = 1; i < n; i++) {
            int x = i, y = i + 1, latest = 0;
            while (x != y && (parent[x] != x || parent[y] != y)) {
                if (parent[x] == x || (parent[y] != y && when[y] < when[x])) {
                    int t = x;
                    x = y;
                    y = t;
                }
                latest = Math.max(latest, when[x]);
                x = parent[x];
            }
            if (x == y) pairs.add(new int[] {latest, i});  // viz: pair
        }
        pairs.sort((u, v) -> u[0] != v[0] ? u[0] - v[0] : u[1] - v[1]);
        int cells = 2000000;
        left = new int[cells];
        right = new int[cells];
        len = new int[cells];
        pre = new int[cells];
        suf = new int[cells];
        best = new int[cells];
        used = 0;
        int[] roots = new int[pairs.size() + 1];
        roots[0] = build(1, n - 1);
        for (int i = 0; i < pairs.size(); i++) roots[i + 1] = switchOn(roots[i], 1, n - 1, pairs.get(i)[1]);
        int[] answers = new int[questions.length];
        for (int i = 0; i < questions.length; i++) {
            int l = questions[i][0], r = questions[i][1], need = questions[i][2] - 1;
            if (need == 0) continue;
            int low = 1, high = pairs.size() + 1;
            while (low < high) {
                int middle = (low + high) / 2;
                seenLen = seenSuf = seenBest = 0;
                collect(roots[middle], 1, n - 1, l, r - 1);
                if (seenBest >= need) high = middle;
                else low = middle + 1;
            }
            answers[i] = low <= pairs.size() ? pairs.get(low - 1)[0] : -1;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] tunnels = new int[m][2], questions = new int[q][3];
        for (int[] e : tunnels) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        for (int[] a : questions) for (int i = 0; i < 3; i++) a[i] = in.nextInt();
        int[] answers = firstDays(n, tunnels, questions);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < answers.length; i++) out.append(i > 0 ? " " : "").append(answers[i]);
        System.out.println(out);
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
