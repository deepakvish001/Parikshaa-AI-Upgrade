import java.io.*;
import java.util.*;

public class Main {
    static final long LIMIT = 1000000000000000000L;  // 10^18

    // Multiples of d in l..r, both ends included: r / d - (l - 1) / d.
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

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int q = Integer.parseInt(st.nextToken());
        long k = Long.parseLong(st.nextToken());
        long a = Long.parseLong(st.nextToken());
        long b = Long.parseLong(st.nextToken());
        long g = gcd(a, b);
        // lcm = a / g * b can pass 2^63: cap it at LIMIT + 1, which no r reaches.
        long both = (a / g > LIMIT / b) ? LIMIT + 1 : a / g * b;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st = new StringTokenizer(br.readLine());
            long l = Long.parseLong(st.nextToken());
            long r = Long.parseLong(st.nextToken());
            long sealed = between(l, r, k);                                    // viz: seal
            long kept = (r - l + 1) - between(l, r, a) - between(l, r, b) + between(l, r, both);  // viz: keep
            out.append(sealed).append(' ').append(kept).append('\n');         // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
