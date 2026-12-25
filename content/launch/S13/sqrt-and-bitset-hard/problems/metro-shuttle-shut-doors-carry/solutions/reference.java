import java.io.*;
import java.util.*;

public class Main {
    // A stop is {a, b, kind number from 1}. Return the number of different minutes.
    static int doorMinutes(int d, int T, String[] kinds, int[][] stops) {
        int words = (T >> 6) + 1;
        long tail = -1L >>> (63 - (T & 63));
        long[][] shut = new long[kinds.length][words];
        for (int k = 0; k < kinds.length; k++) {
            for (int x = 0; x <= T; x++) {
                if (kinds[k].charAt(x % kinds[k].length()) == 'X') shut[k][x >> 6] |= 1L << (x & 63);
            }
        }
        long[] now = new long[words], after = new long[words];
        for (int x = 0; x <= d; x++) now[x >> 6] |= 1L << (x & 63);
        for (int[] s : stops) {
            Arrays.fill(after, 0L);
            orShifted(now, after, s[0]);
            orShifted(now, after, s[1]);
            after[words - 1] &= tail;
            long[] wall = shut[s[2] - 1];
            long carry = 0;
            for (int i = 0; i < words; i++) {
                long sum = (after[i] & wall[i]) + wall[i];
                long over = Long.compareUnsigned(sum, wall[i]) < 0 ? 1 : 0;
                sum += carry;
                if (carry == 1 && sum == 0) over = 1;
                carry = over;
                after[i] = (after[i] | sum) & ~wall[i];
            }
            after[words - 1] &= tail;
            long[] swap = now;
            now = after;  // viz: carry
            after = swap;
        }
        int minutes = 0;
        for (long x : now) minutes += Long.bitCount(x);
        return minutes;
    }

    static void orShifted(long[] from, long[] to, int by) {
        int w = by >> 6, b = by & 63;
        for (int i = w; i < to.length; i++) {
            long x = from[i - w] << b;
            if (b > 0 && i > w) x |= from[i - w - 1] >>> (64 - b);
            to[i] |= x;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt(), d = in.nextInt(), T = in.nextInt();
        String[] kinds = new String[p];
        for (int i = 0; i < p; i++) kinds[i] = in.next();
        int[][] stops = new int[n][3];
        for (int[] s : stops) {
            for (int j = 0; j < 3; j++) s[j] = in.nextInt();
        }
        System.out.println(doorMinutes(d, T, kinds, stops));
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
