import java.io.*;
import java.util.*;

public class Main {
    static long minSecond(long a, long B, long p, int e) {
        long step = 1;
        for (int i = 0; i < e; i++) step *= p;
        for (long m = a; m % p == 0; m /= p) step *= p;
        long upper = B + step, limit = Math.max(upper, a);
        long[] best = new long[6 * (e + 1)];
        Arrays.fill(best, -1);
        best[1] = 0;
        for (long place = 1;;) {
            long x = a / place % p, y = B / place % p;
            long[] found = new long[best.length];
            Arrays.fill(found, -1);
            for (int s = 0; s < best.length; s++) {
                long low = best[s];
                if (low < 0) continue;
                int side = s % 3, count = s / 3 % (e + 1), carry = s / 3 / (e + 1);
                long need = Math.max(0, p - x - carry);
                long[] digits = {0, need, y};
                for (long d : digits) {
                    if (d >= p || d > (upper - low) / place) continue;
                    long value = low + d * place;
                    int out = x + d + carry >= p ? 1 : 0;
                    int newSide = d == y ? side : (d > y ? 2 : 0);
                    int key = (out * (e + 1) + Math.min(e, count + out)) * 3 + newSide;
                    if (found[key] < 0 || value < found[key]) found[key] = value;
                }
            }
            best = found;
            if (place > limit / p) break;
            place *= p;  // viz: digit
        }
        long answer = -1;
        for (int carry = 0; carry < 2; carry++) {
            for (int side = 1; side < 3; side++) {
                long v = best[(carry * (e + 1) + e) * 3 + side];
                if (v >= 0 && (answer < 0 || v < answer)) answer = v;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long a = in.nextLong(), B = in.nextLong(), p = in.nextLong();
            int e = in.nextInt();
            System.out.println(minSecond(a, B, p, e));
        }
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
