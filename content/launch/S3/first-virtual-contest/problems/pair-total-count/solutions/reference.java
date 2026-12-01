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
        while (c <= ' ') c = read();
        long x = 0;
        while (c > ' ') {
            x = x * 10 + (c - '0');
            c = read();
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) nextLong();
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = (int) nextLong();
            long k = nextLong();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = nextLong();
            Arrays.sort(a);
            // count is long: up to n * (n - 1) / 2, about 2 * 10^10.
            long count = 0;
            int l = 0, r = n - 1;
            while (l < r) {
                if (a[l] + a[r] >= k) {
                    count += r - l;                                            // viz: take
                    r--;
                } else {
                    l++;                                                       // viz: move
                }
            }
            out.append(count).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
