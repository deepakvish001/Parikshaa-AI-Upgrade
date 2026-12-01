import java.io.*;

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

    static long nextLong() throws IOException {
        int c = read();
        while (c < '0' || c > '9') c = read();
        long r = 0;
        while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = read(); }
        return r;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) nextLong();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = (int) nextLong();
            // 64-bit counts, and a fresh array for every shipment.
            long[] cnt = new long[101];
            for (int i = 0; i < n; i++) {
                int c = (int) nextLong();
                long a = nextLong();
                cnt[c] += a;                                                   // viz: add
            }
            long pairs = 0, extra = 0;
            for (int c = 1; c <= 100; c++) {
                pairs += cnt[c] / 2;
                extra += cnt[c] % 2;
            }
            out.append(pairs).append(' ').append(extra).append('\n');         // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
