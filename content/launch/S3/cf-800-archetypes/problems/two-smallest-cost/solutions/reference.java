import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = (int) readLong(in);
            long[] a = new long[n];
            int[] c = new int[n];
            for (int i = 0; i < n; i++) a[i] = readLong(in);
            for (int i = 0; i < n; i++) c[i] = (int) readLong(in);
            // Fix a cheapest item m; its partner is the cheapest item from another stall.
            int m = 0;
            for (int i = 1; i < n; i++) {
                if (a[i] < a[m]) {
                    m = i;                                                     // viz: new-min
                }
            }
            long best = -1;
            for (int i = 0; i < n; i++) {
                if (c[i] != c[m] && (best == -1 || a[i] < best)) {
                    best = a[i];                                               // viz: partner
                }
            }
            if (best == -1) {
                out.append("-1\n");                                            // viz: none
            } else {
                out.append(a[m] + best).append('\n');                          // viz: answer
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static long readLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = false;
        if (b == '-') { neg = true; b = in.read(); }
        long r = 0;
        while (b >= '0' && b <= '9') { r = r * 10 + (b - '0'); b = in.read(); }
        return neg ? -r : r;
    }
}
