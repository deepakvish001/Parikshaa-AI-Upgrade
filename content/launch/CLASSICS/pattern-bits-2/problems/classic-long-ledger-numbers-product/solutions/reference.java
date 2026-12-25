import java.io.*;
import java.util.*;

public class Main {
    // res[at..at+2n) gets the products by place of a[i..i+n) and b[i..i+n), before any carry.
    static void karatsuba(long[] a, long[] b, int from, int n, long[] res, int at) {
        if (n <= 32) {
            for (int i = 0; i < 2 * n; i++) res[at + i] = 0;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) res[at + i + j] += a[from + i] * b[from + j];  // viz: small
            return;
        }
        int h = n / 2, m = n - h;
        karatsuba(a, b, from, h, res, at);
        karatsuba(a, b, from + h, m, res, at + 2 * h);
        long[] sa = new long[m], sb = new long[m], mid = new long[2 * m];
        for (int i = 0; i < m; i++) {
            sa[i] = a[from + h + i] + (i < h ? a[from + i] : 0);
            sb[i] = b[from + h + i] + (i < h ? b[from + i] : 0);
        }
        karatsuba(sa, sb, 0, m, mid, 0);
        for (int i = 0; i < 2 * h; i++) mid[i] -= res[at + i];
        for (int i = 0; i < 2 * m; i++) mid[i] -= res[at + 2 * h + i];
        for (int i = 0; i < 2 * m; i++) res[at + h + i] += mid[i];  // viz: join
    }

    static long[] limbs(String s, int n) {
        long[] out = new long[n];
        int place = 1;
        for (int i = 0; i < s.length(); i++) {
            if (i % 4 == 0) place = 1;
            out[i / 4] += (s.charAt(s.length() - 1 - i) - '0') * place;
            place *= 10;
        }
        return out;
    }

    // a and b are strings of digits; return their product as a string.
    static String multiply(String a, String b) {
        int n = (Math.max(a.length(), b.length()) + 3) / 4;
        long[] res = new long[2 * n];
        karatsuba(limbs(a, n), limbs(b, n), 0, n, res, 0);
        StringBuilder out = new StringBuilder();
        long carry = 0;
        for (int i = 0; i < 2 * n; i++) {
            long value = res[i] + carry;
            carry = value / 10000;
            value %= 10000;
            for (int d = 0; d < 4; d++) {
                out.append((char) ('0' + value % 10));
                value /= 10;
            }
        }
        int length = out.length();
        while (length > 1 && out.charAt(length - 1) == '0') length--;
        out.setLength(length);
        return out.reverse().toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        System.out.println(multiply(a, b));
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
