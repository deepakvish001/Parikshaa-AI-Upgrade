import java.io.*;
import java.util.*;

public class Main {
    // CUM[m] = days in the months before month m of a year that is not leap
    static final long[] CUM = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

    static boolean isLeap(long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

    // day 1 is 1 January of year 1; p full years come before year y
    static long dayNumber(long d, int m, long y) {
        long p = y - 1;
        long n = 365 * p + p / 4 - p / 100 + p / 400 + CUM[m] + d;
        if (m > 2 && isLeap(y)) n += 1;   // 29 February of this year is already behind us
        return n;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long d1 = in.nextLong(); int m1 = in.nextInt(); long y1 = in.nextLong();
            long d2 = in.nextLong(); int m2 = in.nextInt(); long y2 = in.nextLong();
            long n1 = dayNumber(d1, m1, y1);
            long n2 = dayNumber(d2, m2, y2);   // viz: numbers
            long ans = Math.abs(n2 - n1);
            out.append(ans).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
