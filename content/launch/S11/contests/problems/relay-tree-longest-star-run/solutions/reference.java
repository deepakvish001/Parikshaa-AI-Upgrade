import java.io.*;
import java.util.*;

public class Main {
    static int add(HashMap<Integer, Integer> cur, int x, int top) {
        if (cur.containsKey(x)) return top;
        int left = cur.getOrDefault(x - 1, 0);
        int right = cur.getOrDefault(x + 1, 0);
        int size = left + 1 + right;
        cur.put(x, size);
        cur.put(x - left, size);
        cur.put(x + right, size);
        if (size > top) top = size;  // viz: grow
        return top;
    }

    // parent[i] for i = 1..n-1 is the parent (0-based) of station i. Return n lengths.
    static int[] longestRuns(int n, int[] parent, int[] c) {
        List<HashMap<Integer, Integer>> store = new ArrayList<>();
        int[] out = new int[n], head = new int[n], nxt = new int[n];
        for (int i = 0; i < n; i++) { store.add(null); head[i] = -1; nxt[i] = -1; }
        for (int i = n - 1; i >= 1; i--) { nxt[i] = head[parent[i]]; head[parent[i]] = i; }
        for (int v = n - 1; v >= 0; v--) {
            int heavy = -1;
            for (int u = head[v]; u >= 0; u = nxt[u])
                if (heavy < 0 || store.get(u).size() > store.get(heavy).size()) heavy = u;
            HashMap<Integer, Integer> cur = heavy < 0 ? new HashMap<>() : store.get(heavy);
            int top = heavy < 0 ? 1 : out[heavy];
            top = add(cur, c[v], top);
            for (int u = head[v]; u >= 0; u = nxt[u]) {
                if (u == heavy) continue;
                for (int x : store.get(u).keySet()) top = add(cur, x, top);
                store.set(u, null);
            }
            store.set(v, cur);
            out[v] = top;  // viz: done
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n], parent = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int i = 1; i < n; i++) parent[i] = in.nextInt() - 1;
        StringBuilder sb = new StringBuilder();
        for (int x : longestRuns(n, parent, c)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
