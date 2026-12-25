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
        // TODO: your code here
        return new long[d + 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
