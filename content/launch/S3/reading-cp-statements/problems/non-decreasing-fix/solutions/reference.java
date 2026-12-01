import java.io.*;
import java.util.*;

public class Main {
    static DataInputStream in;
    static byte[] buf = new byte[1 << 16];
    static int len = 0, ptr = 0;

    static int readByte() throws IOException {
        if (ptr == len) {
            len = in.read(buf, 0, buf.length);
            ptr = 0;
            if (len <= 0) return -1;
        }
        return buf[ptr++];
    }

    static long nextLong() throws IOException {
        int c = readByte();
        while (c < '0' || c > '9') c = readByte();
        long r = 0;
        while (c >= '0' && c <= '9') {
            r = r * 10 + (c - '0');
            c = readByte();
        }
        return r;
    }

    // Raise each slab only as much as needed, left to right. The totals reach
    // 2 * 10^14, so they are long, not int.
    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) nextLong();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = (int) nextLong();
            long flat = nextLong();
            long step = flat;
            long costFlat = 0, costStep = 0;
            for (int i = 1; i < n; i++) {
                long h = nextLong();
                flat = Math.max(h, flat);
                step = Math.max(h, step + 1);
                costFlat += flat - h;
                costStep += step - h;                                          // viz: slab
            }
            out.append(costFlat).append(' ').append(costStep).append('\n');   // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
