import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in), q = (int) nextLong(in);
        // 1-based, n + 1 slots each: a[1..n], pre[0] = 0, pre[i] = a[1] + ... + a[i].
        // long, not int: the totals reach 2 * 10^14.
        long[] a = new long[n + 1];
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            a[i] = nextLong(in);
            pre[i] = pre[i - 1] + a[i];                                        // viz: build
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int kind = (int) nextLong(in);
            if (kind == 1) {
                int p = (int) nextLong(in);
                out.append(a[p]).append('\n');                                 // viz: point
            } else {
                int l = (int) nextLong(in), r = (int) nextLong(in);
                out.append(pre[r] - pre[l - 1]).append('\n');                  // viz: range
            }
        }
        System.out.print(out);
    }

    private static long nextLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0') c = in.read();
        long r = 0;
        while (c >= '0') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return r;
    }
}
