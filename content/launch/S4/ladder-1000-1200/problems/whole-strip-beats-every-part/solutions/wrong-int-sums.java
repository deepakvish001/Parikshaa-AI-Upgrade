import java.io.*;
import java.util.*;

// Mistake: keeps the totals in int. Every profit fits in an int, but 3 plots of 10^9 already make
// 3 * 10^9, which wraps around to a negative number.
public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = readInt(in);
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = readInt(in);
            int[] a = new int[n];
            int total = 0;
            for (int i = 0; i < n; i++) {
                a[i] = readInt(in);
                total += a[i];
            }
            int best = a[0];
            for (int pass = 0; pass < 2; pass++) {
                int lo = pass == 0 ? 0 : 1, hi = pass == 0 ? n - 2 : n - 1;
                int cur = 0;
                for (int i = lo; i <= hi; i++) {
                    cur = Math.max(a[i], cur + a[i]);
                    best = Math.max(best, cur);
                }
            }
            out.append(total > best ? "YES\n" : "NO\n");
        }
        System.out.print(out);
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
        boolean neg = c == '-';
        if (neg) c = in.read();
        int x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return neg ? -x : x;
    }
}
