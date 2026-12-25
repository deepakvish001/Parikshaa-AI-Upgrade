import java.io.*;
import java.util.*;

public class Main {
    static int[] high, second, ties, wait, fine;
    static long[] letters;

    static void pull(int v) {
        int a = 2 * v, b = 2 * v + 1;
        letters[v] = letters[a] + letters[b];
        if (high[a] < high[b]) {
            a = 2 * v + 1;
            b = 2 * v;
        }
        high[v] = high[a];
        if (high[a] == high[b]) {
            ties[v] = ties[a] + ties[b];
            second[v] = Math.max(second[a], second[b]);
        } else {
            ties[v] = ties[a];
            second[v] = Math.max(second[a], high[b]);
        }
    }

    static void capNode(int v, int c, int k) {
        high[v] = c;
        letters[v] += (long) k * ties[v];
        wait[v] += k;
    }

    static void pushDown(int v) {
        int old = Math.max(high[2 * v], high[2 * v + 1]);
        for (int child = 2 * v; child <= 2 * v + 1; child++)
            if (high[child] == old) capNode(child, high[v], wait[v]);
        wait[v] = 0;
    }

    static void build(int v, int lo, int hi) {
        if (lo == hi) {
            high[v] = fine[lo - 1];
            second[v] = -1;
            ties[v] = 1;
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid);
        build(2 * v + 1, mid + 1, hi);
        pull(v);
    }

    static void amnesty(int v, int lo, int hi, int l, int r, int c) {
        if (r < lo || hi < l || high[v] <= c) return;
        if (l <= lo && hi <= r && second[v] < c) {
            capNode(v, c, 1);  // viz: cap
            return;
        }
        pushDown(v);
        int mid = (lo + hi) / 2;
        amnesty(2 * v, lo, mid, l, r, c);
        amnesty(2 * v + 1, mid + 1, hi, l, r, c);
        pull(v);
    }

    static void renew(int v, int lo, int hi, int i, int f) {
        if (lo == hi) {
            high[v] = f;  // viz: renew
            return;
        }
        pushDown(v);
        int mid = (lo + hi) / 2;
        if (i <= mid) renew(2 * v, lo, mid, i, f);
        else renew(2 * v + 1, mid + 1, hi, i, f);
        pull(v);
    }

    static long total(int v, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return letters[v];
        pushDown(v);
        int mid = (lo + hi) / 2;
        return total(2 * v, lo, mid, l, r) + total(2 * v + 1, mid + 1, hi, l, r);
    }

    // events[j] is {1, l, r, c}, {2, i, f, 0} or {3, l, r, 0}. Return the answers of the events of type 3.
    static List<Long> letterCounts(int[] fines, int[][] events) {
        int n = fines.length;
        fine = fines;
        high = new int[4 * n];
        second = new int[4 * n];
        ties = new int[4 * n];
        wait = new int[4 * n];
        letters = new long[4 * n];
        build(1, 1, n);
        List<Long> out = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) amnesty(1, 1, n, e[1], e[2], e[3]);
            else if (e[0] == 2) renew(1, 1, n, e[1], e[2]);
            else out.add(total(1, 1, n, e[1], e[2]));  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] fines = new int[n];
        for (int i = 0; i < n; i++) fines[i] = in.nextInt();
        int[][] events = new int[q][4];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            e[2] = in.nextInt();
            if (e[0] == 1) e[3] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long x : letterCounts(fines, events)) sb.append(x).append('\n');
        System.out.print(sb);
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
