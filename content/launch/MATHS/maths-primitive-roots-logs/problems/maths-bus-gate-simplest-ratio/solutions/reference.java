import java.io.*;
import java.util.*;

public class Main {
    // Return {p, q, moves} for the simplest fraction in [a/b, c/d).
    static long[] gateRatio(long a, long b, long c, long d) {
        long lp = 0, lq = 1, rp = 1, rq = 0, moves = 0;
        while (true) {
            long mp = lp + rp, mq = lq + rq, k;
            if (mp * b < a * mq) {
                k = (a * lq - lp * b - 1) / (rp * b - a * rq);
                lp += k * rp;
                lq += k * rq;
            } else if (mp * d >= c * mq) {
                k = (rp * d - c * rq) / (c * lq - lp * d);
                rp += k * lp;
                rq += k * lq;
            } else {
                return new long[] {mp, mq, moves};  // viz: done
            }
            moves += k;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong();
            long b = in.nextLong();
            long c = in.nextLong();
            long d = in.nextLong();
            long[] res = gateRatio(a, b, c, d);
            out.append(res[0]).append(' ').append(res[1]).append(' ').append(res[2]).append('\n');
        }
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
