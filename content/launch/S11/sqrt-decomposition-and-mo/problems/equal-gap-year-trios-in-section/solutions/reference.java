import java.io.*;
import java.util.*;

public class Main {
    static final int W = 1563;

    static int[] have = new int[100001];
    static long[] seen = new long[W];

    static void add(int y) {
        if (have[y]++ == 0) seen[y >> 6] |= 1L << y;
    }

    static void drop(int y) {
        if (--have[y] == 0) seen[y >> 6] &= ~(1L << y);
    }

    static long shifted(int i, int by) {
        int at = i + (by >> 6), bit = by & 63;
        if (at >= W) return 0;
        long word = seen[at] >>> bit;
        if (bit != 0 && at + 1 < W) word |= seen[at + 1] << (64 - bit);
        return word;
    }

    // Question j is trays l[j] .. r[j] (from 1) and the gap d[j]. Return one answer for each.
    static int[] trioCounts(int[] year, int[] l, int[] r, int[] d) {
        int n = year.length, q = l.length;
        int width = n / ((int) Math.sqrt(q) + 1) + 1;
        long[] keys = new long[q];
        for (int i = 0; i < q; i++) {
            int block = (l[i] - 1) / width;
            int end = r[i] - 1;
            if (block % 2 == 1) end = n - 1 - end;
            keys[i] = ((long) block * n + end) * q + i;
        }
        Arrays.sort(keys);
        int[] out = new int[q];
        int left = 0, right = -1;
        for (long key : keys) {
            int i = (int) (key % q);
            int a = l[i] - 1, b = r[i] - 1;
            while (left > a) add(year[--left]);
            while (right < b) add(year[++right]);
            while (left < a) drop(year[left++]);
            while (right > b) drop(year[right--]);
            int found = 0;
            for (int w = 0; w < W; w++) {
                if (seen[w] != 0) found += Long.bitCount(seen[w] & shifted(w, d[i]) & shifted(w, 2 * d[i]));
            }
            out[i] = found;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] year = new int[n], l = new int[q], r = new int[q], d = new int[q];
        for (int i = 0; i < n; i++) year[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : trioCounts(year, l, r, d)) sb.append(v).append('\n');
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
