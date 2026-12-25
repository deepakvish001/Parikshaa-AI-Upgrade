import java.io.*;
import java.util.*;

public class Main {
    static int[] tree;
    static int size;

    static void put(int i, int value) {
        int x = size + i;
        tree[x] = value;
        for (x /= 2; x > 0; x /= 2) tree[x] = Math.max(tree[2 * x], tree[2 * x + 1]);
    }

    // d[i] is the count for pole i+1. Return the bundles {u, v, t}, or null.
    static List<int[]> hangStrings(int n, int[] d) {
        // TODO: your code here
        return null;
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
