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
            // BUG: "the 2 strongest rowers surely make a boat": pairs neighbours from the
            // top of the sorted order. 2 strong rowers in 1 boat can leave 2 weak rowers
            // with nobody strong enough for them.
            long boats = 0;
            int i = n - 1;
            while (i >= 1) {
                if (a[i] + a[i - 1] >= s) {
                    boats++;
                    i -= 2;
                } else {
                    i -= 1;
                }
            }
            out.append(boats).append('\n');
        }
        System.out.print(out);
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
