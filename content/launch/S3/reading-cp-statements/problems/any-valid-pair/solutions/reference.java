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
            long x = nextLong(); // up to 2 * 10^9: not an int
            long[] a = new long[n];
            for (int k = 0; k < n; k++) a[k] = nextLong(); // the whole test, always
            HashMap<Long, Integer> seen = new HashMap<>(2 * n + 1);
            String ans = "-1";
            for (int j = 1; j <= n; j++) {
                long v = a[j - 1];
                long need = x - v;                                             // viz: look
                Integer found = seen.get(need);
                if (found != null) {
                    int i = found;
                    ans = i + " " + j;                                         // viz: found
                    break;
                }
                seen.putIfAbsent(v, j);
            }
            out.append(ans).append('\n');                                      // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
