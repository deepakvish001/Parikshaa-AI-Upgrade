import java.io.*;
import java.util.*;

public class Main {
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

    static int nextInt() throws IOException {
        int c = read();
        while (c < '0' || c > '9') c = read();
        int r = 0;
        while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = read(); }
        return r;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = nextInt();
            int[][] recs = new int[n][];
            for (int i = 0; i < n; i++) {
                int r = nextInt(), x = nextInt(), y = nextInt();
                recs[i] = new int[] {x + y, Math.min(x, y), r};                // viz: read
            }
            // All 3 rules, in order. Integer.compare avoids the overflow of a - b.
            Arrays.sort(recs, (p, q) -> {
                if (p[0] != q[0]) return Integer.compare(q[0], p[0]);
                if (p[1] != q[1]) return Integer.compare(q[1], p[1]);
                return Integer.compare(p[2], q[2]);
            });
            StringBuilder line = new StringBuilder();
            for (int i = 0; i < n; i++) {
                if (i > 0) line.append(' ');
                line.append(recs[i][2]);
            }
            out.append(line).append('\n');                                     // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
