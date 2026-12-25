import java.io.*;
import java.util.*;

public class Main {
    static int[] group;

    static int find(int x) {
        while (group[x] != x) {
            group[x] = group[group[x]];
            x = group[x];
        }
        return x;
    }

    // marked: ration islands; causeway i joins eu[i] and ev[i]. Return the number of new causeways.
    static int newCauseways(int n, int[] marked, int[] eu, int[] ev) {
        int m = eu.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = ev[i];
            next[2 * i] = head[eu[i]];
            head[eu[i]] = 2 * i;
            to[2 * i + 1] = eu[i];
            next[2 * i + 1] = head[ev[i]];
            head[ev[i]] = 2 * i + 1;
        }
        int[] cnt = new int[n + 1], tin = new int[n + 1], low = new int[n + 1];
        int[] par = new int[n + 1], via = new int[n + 1], st = new int[n + 1], cur = head.clone();
        for (int x : marked) cnt[x] = 1;
        group = new int[n + 1];
        for (int i = 0; i <= n; i++) group[i] = i;
        int[] np = new int[n + 1], nv = new int[n + 1];
        int count = 0, top = 0, timer = 1, root = marked[0];
        tin[root] = low[root] = 1;
        via[root] = -1;
        st[top++] = root;
        while (top > 0) {
            int v = st[top - 1];
            if (cur[v] >= 0) {
                int slot = cur[v];
                cur[v] = next[slot];
                int w = to[slot];
                if (slot / 2 == via[v]) continue;
                if (tin[w] > 0) {
                    low[v] = Math.min(low[v], tin[w]);
                } else {
                    tin[w] = low[w] = ++timer;
                    via[w] = slot / 2;
                    par[w] = v;
                    st[top++] = w;
                }
                continue;
            }
            top--;
            int p = par[v];
            if (p > 0) {
                cnt[p] += cnt[v];  // viz: back
                low[p] = Math.min(low[p], low[v]);
                if (low[v] <= tin[p]) {
                    group[find(v)] = find(p);
                } else if (cnt[v] > 0) {
                    np[count] = p;
                    nv[count++] = v;
                }
            }
        }
        int[] degree = new int[n + 1];
        for (int i = 0; i < count; i++) {
            degree[find(np[i])]++;
            degree[find(nv[i])]++;
        }
        int ends = 0;
        for (int d : degree) if (d == 1) ends++;
        return (ends + 1) / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] marked = new int[k];
        for (int i = 0; i < k; i++) marked[i] = in.nextInt();
        int[] eu = new int[m], ev = new int[m];
        for (int i = 0; i < m; i++) {
            eu[i] = in.nextInt();
            ev[i] = in.nextInt();
        }
        System.out.println(newCauseways(n, marked, eu, ev));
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
