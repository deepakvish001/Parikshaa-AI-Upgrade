import java.io.*;
import java.util.*;

public class Main {
    static int[] up, jump, depth;

    static void add(int i, int p) {
        up[i] = p;  // viz: feed
        depth[i] = depth[p] + 1;
        int j = jump[p];
        jump[i] = depth[p] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : p;
    }

    // lowest common ancestor with one long jump a node
    static int meet(int a, int b) {
        if (depth[a] < depth[b]) {
            int t = a;
            a = b;
            b = t;
        }
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : up[a];
        while (a != b) {
            boolean far = jump[a] != jump[b];
            a = far ? jump[a] : up[a];
            b = far ? jump[b] : up[b];
        }
        return a;
    }

    static int shallow(int a, int b) {
        return depth[a] <= depth[b] ? a : b;
    }

    // Signal i has cables from the points first[i]..last[i]. Return the answers for 1..n.
    static int[] darkSignals(int n, int[] first, int[] last) {
        up = new int[n + 1];
        jump = new int[n + 1];
        depth = new int[n + 1];
        // table[k][j]: the shallowest of meet(i - 1, i) for the 2^k values i that end at j
        int levels = 32 - Integer.numberOfLeadingZeros(n);
        int[][] table = new int[levels][n + 1];
        for (int i = 1; i <= n; i++) {
            int l = first[i], r = last[i], p = l;
            if (l < r) {
                int k = 31 - Integer.numberOfLeadingZeros(r - l);
                p = shallow(table[k][r], table[k][l + (1 << k)]);
            }
            add(i, p);
            table[0][i] = meet(i - 1, i);
            for (int k = 0; (2 << k) <= i; k++) table[k + 1][i] = shallow(table[k][i], table[k][i - (1 << k)]);
        }
        int[] below = new int[n + 1];
        for (int i = n; i >= 1; i--) below[up[i]] += below[i] + 1;
        return Arrays.copyOfRange(below, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] first = new int[n + 1], last = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            first[i] = in.nextInt();
            last[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : darkSignals(n, first, last)) text.append(text.length() > 0 ? " " : "").append(x);
        System.out.println(text);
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
