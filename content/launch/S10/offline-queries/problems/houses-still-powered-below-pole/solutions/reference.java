import java.io.*;
import java.util.*;

public class Main {
    static int total(int[] t, int i) {
        int s = 0;
        for (; i > 0; i -= i & -i) s += t[i];
        return s;
    }

    static int find(int[] top, int x) {
        while (top[x] != x) {
            top[x] = top[top[x]];
            x = top[x];
        }
        return x;
    }

    // poles are 1..n. parent, strength and houses have index 0 unused.
    static int[] poweredHouses(int[] parent, int[] strength, int[] houses, int[] vs, int[] ws) {
        int n = houses.length - 1, q = vs.length;
        int[] sz = new int[n + 1], tin = new int[n + 1], nextFree = new int[n + 1], tree = new int[n + 2], top = new int[n + 1], answer = new int[q];
        Arrays.fill(sz, 1);
        for (int i = n; i >= 2; i--) sz[parent[i]] += sz[i];
        tin[1] = 1;
        nextFree[1] = 2;
        long[] lines = new long[n - 1], order = new long[q];
        for (int i = 2; i <= n; i++) {
            tin[i] = nextFree[parent[i]];
            nextFree[parent[i]] += sz[i];
            nextFree[i] = tin[i] + 1;
            lines[i - 2] = -strength[i] * 100000L + i;
        }
        for (int j = 0; j < q; j++) order[j] = -ws[j] * 100000L + j;
        for (int i = 0; i <= n; i++) top[i] = i;
        Arrays.sort(lines);
        Arrays.sort(order);
        int used = 0;
        for (long key : order) {
            int j = (int) Math.floorMod(key, 100000L);
            while (used < n - 1 && strength[(int) Math.floorMod(lines[used], 100000L)] >= ws[j]) {
                int c = (int) Math.floorMod(lines[used], 100000L), p = parent[c];
                int x = houses[c] + total(tree, tin[c] + sz[c] - 1) - total(tree, tin[c] - 1);
                int t = find(top, p);
                for (int i = tin[p]; i <= n; i += i & -i) tree[i] += x;  // viz: join
                if (t > 1) {
                    for (int i = tin[parent[t]]; i <= n; i += i & -i) tree[i] -= x;
                }
                top[c] = t;
                used++;
            }
            int v = vs[j];
            answer[j] = houses[v] + total(tree, tin[v] + sz[v] - 1) - total(tree, tin[v] - 1);  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], strength = new int[n + 1], houses = new int[n + 1], vs = new int[q], ws = new int[q];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) strength[i] = in.nextInt();
        for (int i = 1; i <= n; i++) houses[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            vs[i] = in.nextInt();
            ws[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : poweredHouses(parent, strength, houses, vs, ws)) sb.append(x).append('\n');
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
