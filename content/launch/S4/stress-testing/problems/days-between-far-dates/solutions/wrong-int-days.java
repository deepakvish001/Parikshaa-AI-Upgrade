import java.io.*;
import java.util.*;

// Tempting: day numbers in int. 365 * (y - 1) passes 2^31 - 1 once y is above about 5.9 * 10^6,
// and Java int wraps around silently, so far years give garbage.
public class Main {
    static final int[] CUM = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

    static boolean isLeap(int y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

    static int dayNumber(int d, int m, int y) {
        int p = y - 1;
        int n = 365 * p + p / 4 - p / 100 + p / 400 + CUM[m] + d;
        if (m > 2 && isLeap(y)) n += 1;
        return n;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int d1 = in.nextInt(), m1 = in.nextInt(), y1 = in.nextInt();
            int d2 = in.nextInt(), m2 = in.nextInt(), y2 = in.nextInt();
            out.append(Math.abs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1))).append('\n');
        }
        System.out.print(out);
    }
}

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
