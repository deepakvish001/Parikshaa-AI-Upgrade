import java.io.*;
import java.util.*;

public class Main {
    // Money is kept in paise, as long: every amount and balance is an exact integer. A balance
    // reaches 10^17 paise; a double cannot tell 2 paise apart up there. Tokens are read byte by
    // byte, so no text is ever turned into a double.
    static DataInputStream in;
    static byte[] buf = new byte[1 << 16];
    static int len = 0, ptr = 0;

    static int read() throws IOException {
        if (ptr == len) {
            len = in.read(buf, 0, buf.length);
            ptr = 0;
            if (len <= 0) return -1;
        }
        return buf[ptr++];
    }

    static int skip() throws IOException {
        int c = read();
        while (c == ' ' || c == '\n' || c == '\r' || c == '\t') c = read();
        return c;
    }

    static int nextInt() throws IOException {
        int c = skip(), v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = read();
        }
        return v;
    }

    // "-0.50" -> -50: the sign is read first, so a whole part of 0 keeps it.
    static long nextPaise() throws IOException {
        int c = skip();
        boolean neg = false;
        if (c == '-') {
            neg = true;
            c = read();
        }
        long v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = read();
        }
        int digits = 0;
        if (c == '.') {
            c = read();
            while (c >= '0' && c <= '9') {
                v = v * 10 + (c - '0');
                digits++;
                c = read();
            }
        }
        while (digits < 2) {
            v *= 10;
            digits++;
        }
        return neg ? -v : v;
    }

    static void show(StringBuilder out, long p) {
        if (p < 0) out.append('-');
        long a = Math.abs(p);                          // |p| <= 10^17, never Long.MIN_VALUE
        out.append(a / 100).append('.').append(a % 100 / 10).append(a % 10);
    }

    static int lowerBound(long[] a, long key) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] < key) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(), q = nextInt();
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            long amt = nextPaise();
            pre[i] = pre[i - 1] + amt;                                         // viz: entry
        }
        long[] sortedBal = Arrays.copyOfRange(pre, 1, n + 1);
        Arrays.sort(sortedBal);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int type = nextInt();
            if (type == 1) {
                int l = nextInt(), r = nextInt();
                long ans = pre[r] - pre[l - 1];                                // viz: sum
                show(out, ans);
            } else {
                long x = nextPaise();
                int ans = lowerBound(sortedBal, x + 1) - lowerBound(sortedBal, x); // viz: count
                out.append(ans);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
