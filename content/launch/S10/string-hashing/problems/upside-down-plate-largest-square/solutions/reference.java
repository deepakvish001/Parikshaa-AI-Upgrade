import java.io.*;
import java.util.*;

public class Main {
    static final long MODP = (1L << 61) - 1;

    static long mulmod(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long x = (lo & MODP) + ((lo >>> 61) | (hi << 3));
        return x >= MODP ? x - MODP : x;
    }

    static long[] pa, pd;
    static long[][] here, turned;
    static int r, c;

    static long[][] table(String[] grid, long across, long down) {
        long[][] t = new long[r + 1][c + 1];
        for (int i = 0; i < r; i++) {
            long run = 0;
            for (int j = 0; j < c; j++) {
                run = (mulmod(run, across) + grid[i].charAt(j)) % MODP;
                t[i + 1][j + 1] = (mulmod(t[i][j + 1], down) + run) % MODP;
            }
        }
        return t;
    }

    static long block(long[][] t, int i, int j, int k) {
        long plus = (t[i + k][j + k] + mulmod(t[i][j], mulmod(pa[k], pd[k]))) % MODP;
        long minus = (mulmod(t[i + k][j], pa[k]) + mulmod(t[i][j + k], pd[k])) % MODP;
        return (plus + MODP - minus) % MODP;
    }

    static int[] first(int k) {
        HashSet<Long> seen = new HashSet<>();
        for (int i = 0; i + k <= r; i++)
            for (int j = 0; j + k <= c; j++) seen.add(block(turned, i, j, k));
        for (int i = 0; i + k <= r; i++)
            for (int j = 0; j + k <= c; j++)
                if (seen.contains(block(here, i, j, k))) return new int[] {i + 1, j + 1};
        return null;
    }

    // Return {k, row, column} of the first hidden block of the largest side.
    static int[] upsideSquare(String[] page) {
        Random rng = new Random();
        long across = 500 + rng.nextInt(Integer.MAX_VALUE - 1000);
        long down = 500 + rng.nextInt(Integer.MAX_VALUE - 1000);
        r = page.length;
        c = page[0].length();
        int side = Math.min(r, c);
        pa = new long[side + 1];
        pd = new long[side + 1];
        pa[0] = pd[0] = 1;
        for (int i = 0; i < side; i++) {
            pa[i + 1] = mulmod(pa[i], across);
            pd[i + 1] = mulmod(pd[i], down);
        }
        String[] flipped = new String[r];
        for (int i = 0; i < r; i++) flipped[i] = new StringBuilder(page[r - 1 - i]).reverse().toString();
        here = table(page, across, down);
        turned = table(flipped, across, down);
        int lo = 1, hi = side;
        int[] best = first(1);  // viz: start
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            int[] spot = first(mid);  // viz: try
            if (spot != null) {
                lo = mid;
                best = spot;  // viz: keep
            } else {
                hi = mid - 1;  // viz: drop
            }
        }
        return new int[] {lo, best[0], best[1]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt();
        String[] page = new String[rows];
        for (int i = 0; i < rows; i++) page[i] = in.next();
        int[] answer = upsideSquare(page);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
