import java.io.*;
import java.util.*;

public class Main {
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
        boolean neg = false;
        if (c == '-') { neg = true; c = read(); }
        long r = 0;
        while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = read(); }
        return neg ? -r : r;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) nextLong();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = (int) nextLong();
            // A difference can reach 4 * 10^9, which does not fit in an int: use long.
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = nextLong();
            long best = 0;
            if (n > 2) {
                Arrays.sort(a);
                long dropMin = a[n - 1] - a[1];                                // viz: drop-min
                long dropMax = a[n - 2] - a[0];                                // viz: drop-max
                best = Math.min(dropMin, dropMax);
            }
            out.append(best).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
