import java.io.*;
import java.util.*;

public class Main {
    static int m, groups, top;
    static int[] root, size, log, first, last, us, vs;

    static void join(int i) {
        int a = us[i], b = vs[i];
        while (root[a] != a) a = root[a];
        while (root[b] != b) b = root[b];
        if (a == b) return;
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        root[b] = a;
        size[a] += size[b];
        log[top++] = b;
        groups--;
    }

    static void add(int lo, int hi) {
        for (int i = lo; i <= hi; i++) join(i);
    }

    static void undo(int mark) {
        while (top > mark) {
            int b = log[--top];
            size[root[b]] -= size[b];
            root[b] = b;
            groups++;
        }
    }

    static void lower(int lo, int hi, int rlo, int rhi) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, start = top;
        add(mid, Math.min(hi, rlo) - 1);
        int r = Math.max(rlo, mid) - 1;
        while (groups > 1 && r < Math.min(rhi, m)) join(++r);
        first[mid] = groups == 1 ? r : m + 1;  // viz: low
        undo(start);
        if (lo < mid) add(Math.max(mid - 1, 1), Math.min(hi, rlo) - 1);
        lower(lo, mid - 1, rlo, first[mid]);
        undo(start);
        if (mid < hi) add(Math.max(rlo, hi), first[mid] - 1);
        lower(mid + 1, hi, first[mid], rhi);
        undo(start);
    }

    static void upper(int lo, int hi, int rlo, int rhi) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, start = top;
        add(lo, mid - 1);
        int r = rhi, low = Math.max(rlo, mid - 1);
        while (groups > 1 && r > low) join(r--);
        last[mid] = groups == 1 ? r : mid - 1;  // viz: high
        undo(start);
        if (lo < mid) add(last[mid] + 1, rhi);
        upper(lo, mid - 1, rlo, last[mid]);
        undo(start);
        if (mid < hi) add(lo, mid);
        upper(mid + 1, hi, last[mid], rhi);
        undo(start);
    }

    static long countBlocks(int n, int[][] ropes) {
        m = ropes.length;
        groups = n;
        top = 0;
        root = new int[n + 1];
        size = new int[n + 1];
        log = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            root[i] = i;
            size[i] = 1;
        }
        first = new int[m + 1];
        last = new int[m + 1];
        us = new int[m + 1];
        vs = new int[m + 1];
        for (int i = 0; i < m; i++) {
            us[i + 1] = ropes[i][0];
            vs[i + 1] = ropes[i][1];
        }
        lower(1, m, 1, m + 1);
        upper(1, m, 0, m);
        long total = 0;
        for (int l = 1; l <= m; l++) total += Math.max(0, last[l] - Math.max(first[l], l) + 1);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), count = in.nextInt();
        int[][] ropes = new int[count][2];
        for (int[] rope : ropes) {
            rope[0] = in.nextInt();
            rope[1] = in.nextInt();
        }
        System.out.println(countBlocks(n, ropes));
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
