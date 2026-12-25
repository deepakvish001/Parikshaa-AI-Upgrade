import java.io.*;
import java.util.*;

public class Main {
    static int[] tree, first, motif, depth;
    static int kinds, n;

    static void change(int d, int by) {
        for (; d <= n; d += d & -d) tree[d] += by;
    }

    static void add(int u) {
        int c = motif[u], d = depth[u];
        if (first[c] == 0) kinds++;
        else if (d < first[c]) change(first[c], -1);
        else return;
        first[c] = d;
        change(d, 1);  // viz: mark
    }

    // teacher[i] and motif[i] are for weaver i, 1..n. questions[j] = {v, k}.
    static int[] generationsNeeded(int count, int[] teacher, int[] motifs, int[][] questions) {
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
