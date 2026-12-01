import java.io.*;
import java.util.*;

public class Main {
    static long between(long l, long r, long d) {
        return r / d - (l - 1) / d;
    }

    static long gcd(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    // Bug: lcm = a / g * b with no cap. Dividing first avoids the overflow of a * b,
    // but the lcm itself can be far beyond 2^63 - 1: for a = 1000000007 and
    // b = 999999999999999989 it wraps to 69101161555513779, so on sample 2 numbers
    // seem to be divisible by both a and b, and the kept count is 14 too high.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int q = Integer.parseInt(st.nextToken());
        long k = Long.parseLong(st.nextToken());
        long a = Long.parseLong(st.nextToken());
        long b = Long.parseLong(st.nextToken());
        long both = a / gcd(a, b) * b;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st = new StringTokenizer(br.readLine());
            long l = Long.parseLong(st.nextToken());
            long r = Long.parseLong(st.nextToken());
            long sealed = between(l, r, k);
            long kept = (r - l + 1) - between(l, r, a) - between(l, r, b) + between(l, r, both);
            out.append(sealed).append(' ').append(kept).append('\n');
        }
        System.out.print(out);
    }
}
