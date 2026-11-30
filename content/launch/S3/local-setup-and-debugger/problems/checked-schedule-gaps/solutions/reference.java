import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in);
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = nextLong(in);
        Arrays.sort(t);
        long best = 0, a = 0, b = 0; // every gap is at least 1
        for (int i = 1; i < n; i++) {
            // Java runs assert only with java -ea. The judge starts Java without -ea, so this
            // line checks the promise on your machine and costs nothing on the judge.
            assert t[i] != t[i - 1] : "2 pings at the same second: " + t[i];
            long g = t[i] - t[i - 1];                                          // viz: check
            if (g > best) {
                best = g; a = t[i - 1]; b = t[i];                              // viz: take
            }
        }
        System.out.println(best + " " + a + " " + b);                          // viz: done
    }

    private static long nextLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
        boolean neg = c == '-';
        if (neg) c = in.read();
        long r = 0;
        while (c >= '0' && c <= '9') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return neg ? -r : r;
    }
}
