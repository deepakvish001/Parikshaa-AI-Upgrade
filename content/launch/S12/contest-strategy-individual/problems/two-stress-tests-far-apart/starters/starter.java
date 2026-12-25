import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] tree, lazy;

    static void addFrom(int left, int d) {
        int v = size + left;
        tree[v] += d;
        while (v > 1) {
            if ((v & 1) == 0) {
                tree[v + 1] += d;
                lazy[v + 1] += d;
            }
            v /= 2;
            tree[v] = Math.max(tree[2 * v], tree[2 * v + 1]) + lazy[v];
        }
    }

    static int mostBroken(int total, int gap, int[] a, int[] b) {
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
