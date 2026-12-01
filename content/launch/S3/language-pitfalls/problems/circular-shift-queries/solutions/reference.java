import java.io.*;
import java.util.*;

public class Main {
    // The values never move. off is how far the ticker has scrolled right, kept in 0..n-1 with
    // Math.floorMod, which is never negative for a positive n (Java's % keeps the sign of the
    // left side). k up to 10^18 is read as a long by a small byte reader.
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
                off = Math.floorMod(off + k % n, (long) n);                    // viz: scroll
            } else if (t == 2) {
                long p = nextLong(), v = nextLong();
                int idx = (int) Math.floorMod(p - 1 - off, (long) n);
                b[idx] = v;                                                    // viz: update
            } else {
                long p = nextLong();
                int idx = (int) Math.floorMod(p - 1 - off, (long) n);
                out.append(b[idx]).append('\n');                               // viz: ask
            }
        }
        System.out.print(out);
    }
}
