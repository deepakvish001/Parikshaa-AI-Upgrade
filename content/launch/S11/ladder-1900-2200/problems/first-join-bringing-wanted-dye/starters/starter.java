import java.io.*;
import java.util.*;

public class Main {
    static int[][] table;

    static int highest(int from, int to) {
        int level = 31 - Integer.numberOfLeadingZeros(to - from);
        return Math.max(table[level][from], table[level][to - (1 << level)]);
    }

    static int root(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // dye[i] is for loom i (index 0 unused); joins holds {a, b}; questions holds {u, c}.
    static int[] firstJoin(int n, int[] dye, int[][] joins, int[][] questions) {
        // TODO: your code here
        return new int[0];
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
