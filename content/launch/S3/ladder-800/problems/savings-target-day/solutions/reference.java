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
        while (c != '-' && (c < '0' || c > '9')) c = read();
        boolean neg = false;
        if (c == '-') { neg = true; c = read(); }
        long r = 0;
        while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = read(); }
        return neg ? -r : r;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) nextLong();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = (int) nextLong();
            long s = nextLong();
            long[] a = new long[n], b = new long[n];
            for (int i = 0; i < n; i++) a[i] = nextLong();
            for (int i = 0; i < n; i++) b[i] = nextLong();
            // The whole test is read before the scan, so the break below is safe.
            long diya = 0, aarav = s;
            int day = -1;
            for (int i = 0; i < n; i++) {
                diya += a[i];
                aarav += b[i];                                                 // viz: day
                if (diya >= aarav) {   // "catches up" means at least as much: >=, not >
                    day = i + 1;
                    break;
                }
            }
            out.append(day).append('\n');                                      // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
