import java.io.*;
import java.util.*;

public class Main {
    static int[] nx, link, len, depth, jump;
    static int total = 1;

    static int extend(int last, int c) {
        int p = last, cur = -1, q;
        if (nx[p * 26 + c] != 0) {
            q = nx[p * 26 + c];
            if (len[q] == len[p] + 1) return q;
        } else {
            cur = total++;
            len[cur] = len[last] + 1;
            link[cur] = 0;
            while (p >= 0 && nx[p * 26 + c] == 0) { nx[p * 26 + c] = cur; p = link[p]; }
            if (p < 0) return cur;
            q = nx[p * 26 + c];
            if (len[q] == len[p] + 1) { link[cur] = q; return cur; }
        }
        int clone = total++;
        System.arraycopy(nx, q * 26, nx, clone * 26, 26);
        link[clone] = link[q];
        len[clone] = len[p] + 1;
        while (p >= 0 && nx[p * 26 + c] == q) { nx[p * 26 + c] = clone; p = link[p]; }
        link[q] = clone;
        if (cur < 0) return clone;
        link[cur] = clone;
        return cur;
    }

    static int shared(int a, int b) {
        if (depth[a] < depth[b]) { int s = a; a = b; b = s; }
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : link[a];
        while (a != b) {
            if (jump[a] != jump[b]) { a = jump[a]; b = jump[b]; }
            else { a = link[a]; b = link[b]; }
        }
        return len[a];
    }

    static long[] countPhrases(String keys) {
        int n = keys.length(), nodes = 1, top = 0;
        int[] kids = new int[(n + 1) * 26], stack = new int[n + 1], typed = new int[n];
        for (int i = 0; i < n; i++) {
            char ch = keys.charAt(i);
            if (ch == '<') {
                if (top > 0) top--;
                typed[i] = -1;
                continue;
            }
            int slot = stack[top] * 26 + ch - 'a';
            if (kids[slot] == 0) kids[slot] = nodes++;
            stack[++top] = kids[slot];
            typed[i] = kids[slot];
        }
        int cap = 2 * nodes + 2;
        nx = new int[cap * 26];
        link = new int[cap];
        len = new int[cap];
        link[0] = -1;
        int[] state = new int[nodes], bfs = new int[nodes];
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int v = bfs[head];
            for (int c = 0; c < 26; c++) {
                int child = kids[v * 26 + c];
                if (child != 0) {
                    state[child] = extend(state[v], c);
                    bfs[tail++] = child;
                }
            }
        }
        int[] bucket = new int[n + 2], order = new int[total];
        for (int v = 0; v < total; v++) bucket[len[v]]++;
        for (int i = 1; i < bucket.length; i++) bucket[i] += bucket[i - 1];
        for (int v = 0; v < total; v++) order[--bucket[len[v]]] = v;
        depth = new int[total];
        jump = new int[total];
        int[] weight = new int[total], tin = new int[total], freeAt = new int[total], at = new int[total];
        for (int i = 1; i < total; i++) {
            int v = order[i], p = link[v], j = jump[p];
            depth[v] = depth[p] + 1;
            jump[v] = depth[p] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : p;
        }
        Arrays.fill(weight, 1);
        for (int i = total - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
        freeAt[0] = 1;
        for (int i = 1; i < total; i++) {
            int v = order[i], p = link[v];
            tin[v] = freeAt[p];
            freeAt[p] += weight[v];
            freeAt[v] = tin[v] + 1;
            at[tin[v]] = v;
        }
        TreeSet<Integer> live = new TreeSet<>();
        int[] added = new int[n];
        long[] before = new long[n], answers = new long[n];
        long count = 0;
        int depthNow = 0;
        for (int i = 0; i < n; i++) {
            if (typed[i] < 0) {
                if (depthNow > 0) {
                    depthNow--;
                    live.remove(added[depthNow]);
                    count = before[depthNow];
                }
            } else {
                int x = state[typed[i]], t = tin[x], best = 0;
                Integer right = live.higher(t), left = live.lower(t);
                if (right != null) best = shared(x, at[right]);
                if (left != null) best = Math.max(best, shared(at[left], x));
                added[depthNow] = t;
                before[depthNow++] = count;
                count += len[x] - best;
                live.add(t);
            }
            answers[i] = count;  // viz: key
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (long x : countPhrases(in.next())) out.append(x).append('\n');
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
