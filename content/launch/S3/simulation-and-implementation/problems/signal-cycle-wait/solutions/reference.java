import java.io.*;
import java.util.*;

public class Main {
    static long g, cycle;

    // Green is the half-open range [0, g) of the cycle.
    static boolean isGreen(long p) {
        return p < g;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        g = readLong(in);
        long y = readLong(in), r = readLong(in);
        int q = (int) readLong(in);
        cycle = g + y + r;              // up to 3 * 10^9: long, not int
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long t = readLong(in);
            long p = t % cycle;                                                // viz: phase
            if (isGreen(p)) {
                out.append("0\n");                                             // viz: green
            } else {
                out.append(cycle - p).append('\n');                            // viz: stop
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        long v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = in.read();
        }
        return v;
    }
}
