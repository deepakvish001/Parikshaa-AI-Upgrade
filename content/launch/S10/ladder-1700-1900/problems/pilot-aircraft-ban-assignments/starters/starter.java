import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long[] path(long[] base, int length, int cap) {
        long[] free = new long[cap], used = new long[cap];
        System.arraycopy(base, 0, free, 0, base.length);
        int top = base.length;
        for (int step = 0; step < length; step++) {
            top = Math.min(cap, top + 1);
            for (int j = top - 1; j >= 0; j--) {
                long both = (free[j] + used[j]) % M;
                used[j] = j > 0 ? free[j - 1] : 0;
                free[j] = both;
            }  // viz: edge
        }
        long[] out = new long[top];
        for (int j = 0; j < top; j++) out[j] = (free[j] + used[j]) % M;
        return out;
    }

    static int root(int[] parent, int v) {
        while (parent[v] != v) v = parent[v] = parent[parent[v]];
        return v;
    }

    static long countAssignments(int n, int[][] bans) {
        // TODO: your code here
        return 0;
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
