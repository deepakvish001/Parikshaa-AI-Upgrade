import java.io.*;
import java.util.*;

public class Main {
    // The input is read byte by byte: StreamTokenizer keeps numbers as double, and a double is
    // not exact above 2^53, while A can be 10^18.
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
        while (c < '0' || c > '9') c = read();
        long v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = read();
        }
        return v;
    }

    // The first index whose value is >= key (Arrays.binarySearch returns any copy of an equal key).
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
        int n = (int) nextLong(), q = (int) nextLong();
        long[] pre = new long[n + 1], areas = new long[n];
        for (int i = 1; i <= n; i++) {
            long w = nextLong(), h = nextLong();
            // w and h are long, so w * h is a long product. With int w, h it overflows first.
            long area = w * h;
            areas[i - 1] = area;
            pre[i] = pre[i - 1] + area;                                        // viz: area
        }
        Arrays.sort(areas);
        StringBuilder out = new StringBuilder();
        for (int qi = 0; qi < q; qi++) {
            int type = (int) nextLong();
            long ans;
            if (type == 1) {
                int l = (int) nextLong(), r = (int) nextLong();
                ans = pre[r] - pre[l - 1];                                     // viz: sum
            } else {
                long A = nextLong();
                ans = n - lowerBound(areas, A);                                // viz: count
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
