import java.io.*;
import java.util.*;

public class Main {
    static final String[] NAMES = {"RGB", "RBG", "GRB", "GBR", "BRG", "BGR"};
    static int[][] perm = new int[6][3], after = new int[6][6], table;
    static int states;
    static byte[][][] f;
    static int[] tag;
    static String border;

    static void pull(int v) {
        for (int p = 0; p < 6; p++)
            for (int x = 0; x < states; x++) f[v][p][x] = f[2 * v + 1][p][f[2 * v][p][x]];
    }

    static void paint(int v, int p) {
        byte[][] old = f[v].clone();
        for (int i = 0; i < 6; i++) f[v][i] = old[after[i][p]];
        tag[v] = after[p][tag[v]];
    }

    static void push(int v) {
        if (tag[v] != 0) {
            paint(2 * v, tag[v]);
            paint(2 * v + 1, tag[v]);
            tag[v] = 0;
        }
    }

    static void build(int v, int lo, int hi) {
        f[v] = new byte[6][8];
        if (lo == hi) {
            int c = "RGB".indexOf(border.charAt(lo));
            for (int p = 0; p < 6; p++)
                for (int x = 0; x < states; x++) f[v][p][x] = (byte) table[x][perm[p][c]];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid);
        build(2 * v + 1, mid + 1, hi);
        pull(v);
    }

    static void update(int v, int lo, int hi, int l, int r, int p) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            paint(v, p);
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        update(2 * v, lo, mid, l, r, p);
        update(2 * v + 1, mid + 1, hi, l, r, p);
        pull(v);
    }

    static int walk(int v, int lo, int hi, int l, int r, int x) {
        if (r < lo || hi < l) return x;
        if (l <= lo && hi <= r) return f[v][0][x];
        push(v);
        int mid = (lo + hi) / 2;
        x = walk(2 * v, lo, mid, l, r, x);
        return walk(2 * v + 1, mid + 1, hi, l, r, x);
    }

    // table[x] holds the next state on R, G and B. An order is {kind, l, r, last}.
    // Return the answers of the orders of kind 2.
    static List<Integer> runHead(int[][] next, String word, String[][] orders) {
        table = next;
        border = word;
        states = next.length;
        for (int p = 0; p < 6; p++)
            for (int c = 0; c < 3; c++) perm[p][c] = "RGB".indexOf(NAMES[p].charAt(c));
        for (int a = 0; a < 6; a++)
            for (int b = 0; b < 6; b++)
                for (int p = 0; p < 6; p++) {
                    boolean ok = true;
                    for (int c = 0; c < 3; c++) ok = ok && perm[p][c] == perm[a][perm[b][c]];
                    if (ok) after[a][b] = p;
                }
        int n = word.length();
        f = new byte[4 * n][][];
        tag = new int[4 * n];
        build(1, 0, n - 1);
        List<Integer> answers = new ArrayList<>();
        for (String[] o : orders) {
            int l = Integer.parseInt(o[1]) - 1, r = Integer.parseInt(o[2]) - 1;  // viz: order
            if (o[0].equals("1")) {
                int p = 0;
                while (!o[3].equals(NAMES[p])) p++;
                update(1, 0, n - 1, l, r, p);
            } else {
                answers.add(walk(1, 0, n - 1, l, r, Integer.parseInt(o[3])));
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int s = in.nextInt();
        int[][] next = new int[s][3];
        for (int x = 0; x < s; x++)
            for (int c = 0; c < 3; c++) next[x][c] = in.nextInt();
        String word = in.next();
        String[][] orders = new String[q][4];
        for (int i = 0; i < q; i++)
            for (int k = 0; k < 4; k++) orders[i][k] = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : runHead(next, word, orders)) out.append(x).append('\n');
        System.out.print(out);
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
