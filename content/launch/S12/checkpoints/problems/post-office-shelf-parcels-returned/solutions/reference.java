import java.io.*;
import java.util.*;

public class Main {
    static long[] leafBlock(long v, long c) {
        long base = Math.max(0, v - c);
        return new long[] {v, Math.min(c, Math.max(0, v)), Math.max(0, Math.min(c, c + v)), base, c - (Math.max(0, v) - base)};
    }
    static long[] joinBlocks(long[] p, long[] s, long c) {
        long low = Math.min(s[2], Math.max(s[1], p[1] + s[0]));
        long high = Math.min(s[2], Math.max(s[1], p[2] + s[0]));
        long at0 = p[3] + s[3] + Math.max(0, p[1] - s[4]);
        long atc = p[3] + c - p[4] + s[3] + Math.max(0, p[2] - s[4]);
        return new long[] {p[0] + s[0], low, high, at0, c - (atc - at0)};
    }
    // Every request is {1, i, v} or {2, l, r, x}. Return {parcels, returned} for every request of type 2.
    static List<long[]> shelfReport(int n, long c, long[] a, long[][] requests) {
        int size = 1;
        while (size < n) size *= 2;
        long[][] tree = new long[2 * size][];
        for (int i = 0; i < 2 * size; i++) tree[i] = new long[] {0, 0, c, 0, c};
        for (int i = 0; i < n; i++) tree[size + i] = leafBlock(a[i], c);  // viz: leaf
        for (int i = size - 1; i > 0; i--) tree[i] = joinBlocks(tree[2 * i], tree[2 * i + 1], c);
        List<long[]> answers = new ArrayList<>();
        int[] front = new int[80];
        int[] rear = new int[80];
        for (long[] request : requests) {
            if (request[0] == 1) {
                int i = size + (int) request[1] - 1;
                tree[i] = leafBlock(request[2], c);
                for (i /= 2; i > 0; i /= 2) tree[i] = joinBlocks(tree[2 * i], tree[2 * i + 1], c);
                continue;
            }
            int lo = size + (int) request[1] - 1, hi = size + (int) request[2];
            long x = request[3], back = 0;
            int f = 0, r = 0;
            for (; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) front[f++] = lo++;
                if ((hi & 1) == 1) rear[r++] = --hi;
            }
            while (r > 0) front[f++] = rear[--r];
            for (int k = 0; k < f; k++) {
                long[] b = tree[front[k]];
                back += b[3] + Math.max(0, x - b[4]);
                x = Math.min(b[2], Math.max(b[1], x + b[0]));
            }
            answers.add(new long[] {x, back});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        int q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[][] requests = new long[q][];
        for (int i = 0; i < q; i++) {
            long kind = in.nextLong();
            requests[i] = new long[kind == 1 ? 3 : 4];
            requests[i][0] = kind;
            for (int k = 1; k < requests[i].length; k++) requests[i][k] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long[] p : shelfReport(n, c, a, requests)) out.append(p[0]).append(' ').append(p[1]).append('\n');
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
