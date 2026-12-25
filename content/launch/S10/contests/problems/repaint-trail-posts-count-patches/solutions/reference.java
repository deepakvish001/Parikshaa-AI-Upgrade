import java.io.*;
import java.util.*;

public class Main {
    static final int SIZE = 1 << 18;
    static int[] first = new int[SIZE], last = new int[SIZE];
    static int[][] to = new int[SIZE][3], pairs = new int[SIZE][9];

    static int code(char c) {
        return c == 'R' ? 0 : c == 'G' ? 1 : 2;
    }

    static int[] moved = new int[9];

    static void paint(int v, int[] f) {
        int[] a = pairs[v];
        Arrays.fill(moved, 0);
        for (int x = 0; x < 3; x++)
            for (int y = 0; y < 3; y++) moved[f[x] * 3 + f[y]] += a[x * 3 + y];
        System.arraycopy(moved, 0, a, 0, 9);
        first[v] = f[first[v]];
        last[v] = f[last[v]];
        for (int c = 0; c < 3; c++) to[v][c] = f[to[v][c]];
    }

    static void pull(int v) {
        int l = 2 * v, r = 2 * v + 1;
        for (int k = 0; k < 9; k++) pairs[v][k] = pairs[l][k] + pairs[r][k];
        pairs[v][last[l] * 3 + first[r]]++;
        first[v] = first[l];
        last[v] = last[r];
    }

    static void push(int v) {
        if (to[v][0] == 0 && to[v][1] == 1 && to[v][2] == 2) return;
        paint(2 * v, to[v]);
        paint(2 * v + 1, to[v]);
        for (int c = 0; c < 3; c++) to[v][c] = c;
    }

    static void build(int v, int lo, int hi, String s) {
        for (int c = 0; c < 3; c++) to[v][c] = c;
        if (lo == hi) {
            first[v] = last[v] = code(s.charAt(lo - 1));
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid, s);
        build(2 * v + 1, mid + 1, hi, s);
        pull(v);
    }

    static void update(int v, int lo, int hi, int l, int r, int[] f) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            paint(v, f);
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        update(2 * v, lo, mid, l, r, f);
        update(2 * v + 1, mid + 1, hi, l, r, f);
        pull(v);
    }

    static int before, changes;

    static void query(int v, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            for (int k = 0; k < 9; k++)
                if (k % 4 != 0) changes += pairs[v][k];
            if (before >= 0 && before != first[v]) changes++;
            before = last[v];
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        query(2 * v, lo, mid, l, r);
        query(2 * v + 1, mid + 1, hi, l, r);
    }

    // order i is kind[i], l[i], r[i] and table[i]. Return the answers of the orders of kind 2.
    static List<Integer> paintPatches(int n, String posts, int[] kind, int[] l, int[] r, String[] table) {
        build(1, 1, n, posts);
        List<Integer> answers = new ArrayList<>();
        for (int i = 0; i < kind.length; i++) {
            if (kind[i] == 1) {
                int[] f = {code(table[i].charAt(0)), code(table[i].charAt(1)), code(table[i].charAt(2))};
                update(1, 1, n, l[i], r[i], f);  // viz: paint
            } else {
                before = -1;
                changes = 0;
                query(1, 1, n, l[i], r[i]);
                answers.add(changes + 1);  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String posts = in.next();
        int[] kind = new int[q], l = new int[q], r = new int[q];
        String[] table = new String[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            if (kind[i] == 1) table[i] = in.next();
        }
        StringBuilder out = new StringBuilder();
        for (int a : paintPatches(n, posts, kind, l, r, table)) out.append(a).append('\n');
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
