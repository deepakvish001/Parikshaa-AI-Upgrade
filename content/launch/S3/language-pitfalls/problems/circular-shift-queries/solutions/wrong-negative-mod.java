import java.io.*;
import java.util.*;

public class Main {
    // Uses % as if it were the maths remainder. Java's % keeps the sign of the left side, so
    // (p - 1 - off) % n is negative whenever p - 1 < off: ArrayIndexOutOfBoundsException.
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

    static long nextLong() throws IOException {
        int c = read();
        while (c != '-' && (c < '0' || c > '9')) c = read();
        boolean neg = c == '-';
        if (neg) c = read();
        long v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = read();
        }
        return neg ? -v : v;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(), q = (int) nextLong();
        long[] b = new long[n];
        for (int i = 0; i < n; i++) b[i] = nextLong();
        long off = 0;
        StringBuilder out = new StringBuilder();
        for (int qi = 0; qi < q; qi++) {
            int t = (int) nextLong();
            if (t == 1) {
                long k = nextLong();
                off = (off + k) % n;
            } else if (t == 2) {
                long p = nextLong(), v = nextLong();
                int idx = (int) ((p - 1 - off) % n);
                b[idx] = v;
            } else {
                long p = nextLong();
                int idx = (int) ((p - 1 - off) % n);
                out.append(b[idx]).append('\n');
            }
        }
        System.out.print(out);
    }
}
