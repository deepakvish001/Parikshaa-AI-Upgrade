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

    static int nextInt() throws IOException {
        int c = readByte();
        while (c != '-' && (c < '0' || c > '9')) c = readByte();
        boolean neg = c == '-';
        if (neg) c = readByte();
        int r = 0;
        while (c >= '0' && c <= '9') {
            r = r * 10 + (c - '0');
            c = readByte();
        }
        return neg ? -r : r;
    }

    // 1 count table for the whole input; after each bus only its own cells go back to 0.
    static int[] cnt = new int[1000001];

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = nextInt();
            int[] vals = new int[n];
            int bestV = 0, bestC = 0;
            for (int i = 0; i < n; i++) {
                vals[i] = nextInt();
                int x = vals[i];
                cnt[x]++;
                int c = cnt[x];                                                // viz: count
                if (c > bestC || (c == bestC && x < bestV)) {
                    bestV = x;
                    bestC = c;
                }
            }
            out.append(bestV).append(' ').append(bestC).append('\n');         // viz: answer
            for (int x : vals) {
                cnt[x] = 0;                                                    // viz: reset
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
