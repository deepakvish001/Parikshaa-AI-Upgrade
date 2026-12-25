import java.io.*;
import java.util.*;

public class Main {
    static class Entry {
        boolean held;
        ArrayList<Integer> waiting = new ArrayList<>();
    }

    // holding j: (hb[j], ht[j]); reader i: (rb[i], rt[i]); link of day d: (a[d-1], b[d-1]).
    static int[] servedDays(int n, int[] hb, int[] ht, int[] rb, int[] rt, int[] a, int[] b) {
        int[] parent = new int[n + 1];
        int[] days = new int[rb.length];
        Arrays.fill(days, -1);
        @SuppressWarnings("unchecked")
        HashMap<Integer, Entry>[] state = new HashMap[n + 1];
        for (int v = 0; v <= n; v++) {
            parent[v] = v;
            state[v] = new HashMap<>();
        }
        for (int j = 0; j < hb.length; j++) state[hb[j]].computeIfAbsent(ht[j], k -> new Entry()).held = true;
        for (int i = 0; i < rb.length; i++) {
            Entry e = state[rb[i]].computeIfAbsent(rt[i], k -> new Entry());
            if (e.held) days[i] = 0;
            else e.waiting.add(i);
        }
        for (int day = 1; day <= a.length; day++) {
            int x = root(parent, a[day - 1]), y = root(parent, b[day - 1]);  // viz: link
            if (x == y) continue;
            if (state[x].size() < state[y].size()) {
                int t = x;
                x = y;
                y = t;
            }
            parent[y] = x;
            for (Map.Entry<Integer, Entry> item : state[y].entrySet()) {
                Entry small = item.getValue();
                Entry big = state[x].get(item.getKey());
                if (big == null) {
                    state[x].put(item.getKey(), small);
                } else if (big.held || small.held) {
                    for (int i : big.waiting) days[i] = day;  // viz: serve
                    for (int i : small.waiting) days[i] = day;
                    big.held = true;
                    big.waiting = new ArrayList<>();
                } else {
                    if (big.waiting.size() < small.waiting.size()) {
                        ArrayList<Integer> t = big.waiting;
                        big.waiting = small.waiting;
                        small.waiting = t;
                    }
                    big.waiting.addAll(small.waiting);
                }
            }
            state[y] = null;
        }
        return days;
    }
    static int root(int[] parent, int v) {
        while (parent[v] != v) {
            parent[v] = parent[parent[v]];
            v = parent[v];
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), h = in.nextInt(), r = in.nextInt(), m = in.nextInt();
        int[] hb = new int[h], ht = new int[h], rb = new int[r], rt = new int[r], a = new int[m], b = new int[m];
        for (int i = 0; i < h; i++) {
            hb[i] = in.nextInt();
            ht[i] = in.nextInt();
        }
        for (int i = 0; i < r; i++) {
            rb[i] = in.nextInt();
            rt[i] = in.nextInt();
        }
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int d : servedDays(n, hb, ht, rb, rt, a, b)) out.append(d).append(' ');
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
