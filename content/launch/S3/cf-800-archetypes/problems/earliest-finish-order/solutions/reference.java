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
        long v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = readByte();
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) nextLong();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = (int) nextLong();
            long[] p = new long[n];
            for (int k = 0; k < n; k++) p[k] = nextLong();
            Integer[] order = new Integer[n];
            for (int k = 0; k < n; k++) order[k] = k;
            Arrays.sort(order, (x, y) -> p[x] != p[y] ? Long.compare(p[x], p[y]) : Integer.compare(x, y)); // viz: sort
            long fin = 0, total = 0; // both need 64 bits
            for (int i : order) {
                fin += p[i];
                total += fin;                                                  // viz: finish
            }
            out.append(total).append('\n');
            for (int k = 0; k < n; k++) out.append(order[k] + 1).append(k + 1 < n ? ' ' : '\n'); // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
