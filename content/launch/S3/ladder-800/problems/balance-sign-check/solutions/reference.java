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
            long m = nextLong(), r = nextLong();
            long bal = 0;  // up to 2 * 10^14 in size: an int would overflow
            int lucky = 0;
            for (int i = 0; i < n; i++) {
                bal += nextLong();
                // Java's % is negative for a negative bal; Math.floorMod(bal, m) is the same fix.
                long rem = ((bal % m) + m) % m;                                 // viz: day
                if (rem == r) lucky++;
            }
            out.append(lucky).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
