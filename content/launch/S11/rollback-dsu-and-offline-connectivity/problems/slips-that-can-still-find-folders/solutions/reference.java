import java.io.*;
import java.util.*;

public class Main {
    static int[] parent;
    static HashMap<Integer, long[]>[] bag;
    static long total;

    static int root(int a) {
        while (parent[a] != a) {
            parent[a] = parent[parent[a]];
            a = parent[a];
        }
        return a;
    }

    static void join(int u, int v) {
        u = root(u);
        v = root(v);
        if (u == v) return;
        if (bag[u].size() < bag[v].size()) {
            int t = u;
            u = v;
            v = t;
        }
        parent[v] = u;
        for (Map.Entry<Integer, long[]> entry : bag[v].entrySet()) {
            long[] value = entry.getValue();
            long[] have = bag[u].computeIfAbsent(entry.getKey(), key -> new long[2]);
            total += value[0] * have[1] + value[1] * have[0];  // viz: merge
            have[0] += value[0];
            have[1] += value[1];
        }
        bag[v] = null;
    }

    // tubes[i] is taken out on day i+1 if i+1 <= d. Return d+1 counts.
    @SuppressWarnings("unchecked")
    static long[] tallySlips(int n, int[] subject, int[] amount, int[][] tubes, int d) {
        parent = new int[n + 1];
        bag = new HashMap[n + 1];
        for (int i = 1; i <= n; i++) {
            parent[i] = i;
            bag[i] = new HashMap<>();
            bag[i].put(subject[i - 1], new long[] {Math.max(amount[i - 1], 0), Math.max(-amount[i - 1], 0)});
        }
        total = 0;
        for (int i = d; i < tubes.length; i++) join(tubes[i][0], tubes[i][1]);
        long[] out = new long[d + 1];
        for (int day = d; day > 0; day--) {
            out[day] = total;  // viz: day
            join(tubes[day - 1][0], tubes[day - 1][1]);
        }
        out[0] = total;
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt();
        int[] subject = new int[n];
        int[] amount = new int[n];
        for (int i = 0; i < n; i++) subject[i] = in.nextInt();
        for (int i = 0; i < n; i++) amount[i] = in.nextInt();
        int[][] tubes = new int[m][2];
        for (int[] e : tubes) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : tallySlips(n, subject, amount, tubes, d)) out.append(x).append(' ');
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
