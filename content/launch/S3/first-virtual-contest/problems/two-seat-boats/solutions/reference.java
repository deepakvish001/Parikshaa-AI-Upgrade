import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = (int) readLong(in);
            long s = readLong(in);
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = readLong(in);
            Arrays.sort(a);
            int lo = 0, hi = n - 1;
            long boats = 0;
            while (lo < hi) {
                if (a[lo] + a[hi] >= s) {
                    // The weakest rower left can sit with the strongest: send them together.
                    boats++;                                                   // viz: pair
                    lo++;
                    hi--;
                } else {
                    // Even the strongest rower left is not enough for a[lo]: a[lo] stays ashore.
                    lo++;                                                      // viz: skip
                }
            }
            out.append(boats).append('\n');                                   // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        long x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return x;
    }
}
