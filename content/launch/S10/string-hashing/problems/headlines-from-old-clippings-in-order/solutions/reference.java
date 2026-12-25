import java.io.*;
import java.util.*;

public class Main {
    static final long MODP = (1L << 61) - 1;

    static long mulmod(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long x = (lo & MODP) + ((lo >>> 61) | (hi << 3));
        return x >= MODP ? x - MODP : x;
    }

    static long[] value, pw;

    static boolean same(int x, int y, int len) {
        long a = value[x + len] - mulmod(value[x], pw[len]);
        long b = value[y + len] - mulmod(value[y], pw[len]);
        return (a < 0 ? a + MODP : a) == (b < 0 ? b + MODP : b);
    }

    static int compare(String page, int[][] first, int[][] second, int a, int b) {
        int i = 0, j = 0;
        int x = first[0][0] - 1, xe = first[0][1];
        int y = second[0][0] - 1, ye = second[0][1];
        while (true) {
            int len = Math.min(xe - x, ye - y);  // viz: piece
            if (!same(x, y, len)) {
                int lo = 0, hi = len - 1;
                while (lo < hi) {
                    int mid = (lo + hi + 1) / 2;
                    if (same(x, y, mid)) lo = mid;
                    else hi = mid - 1;
                }
                return page.charAt(x + lo) < page.charAt(y + lo) ? -1 : 1;  // viz: differ
            }
            x += len;
            y += len;
            if (x == xe && ++i < first.length) {
                x = first[i][0] - 1;
                xe = first[i][1];
            }
            if (y == ye && ++j < second.length) {
                y = second[j][0] - 1;
                ye = second[j][1];
            }
            if (i == first.length || j == second.length) break;
        }
        if (i == first.length && j == second.length) return a - b;
        return i == first.length ? -1 : 1;  // viz: ended
    }

    // headlines[i][k] = {l, r}. Return the headline numbers in sorted order.
    static int[] sortHeadlines(String page, int[][][] headlines) {
        int n = page.length();
        long base = 500 + new Random().nextInt(Integer.MAX_VALUE - 1000);
        value = new long[n + 1];
        pw = new long[n + 1];
        pw[0] = 1;
        for (int i = 0; i < n; i++) {
            value[i + 1] = (mulmod(value[i], base) + page.charAt(i)) % MODP;
            pw[i + 1] = mulmod(pw[i], base);
        }
        Integer[] order = new Integer[headlines.length];
        for (int i = 0; i < order.length; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> compare(page, headlines[a], headlines[b], a, b));
        int[] numbers = new int[order.length];
        for (int i = 0; i < order.length; i++) numbers[i] = order[i] + 1;
        return numbers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), h = in.nextInt();
        String page = in.next();
        int[][][] headlines = new int[h][][];
        for (int i = 0; i < h; i++) {
            int t = in.nextInt();
            headlines[i] = new int[t][2];
            for (int k = 0; k < t; k++) {
                headlines[i][k][0] = in.nextInt();
                headlines[i][k][1] = in.nextInt();
            }
        }
        StringBuilder out = new StringBuilder();
        for (int k : sortHeadlines(page, headlines)) out.append(k).append(' ');
        System.out.println(out);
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
