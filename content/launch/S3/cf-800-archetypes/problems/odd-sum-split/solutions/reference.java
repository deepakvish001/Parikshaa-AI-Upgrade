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
            int odd = 0;
            for (int i = 0; i < n; i++) {
                long x = nextLong();
                // x % 2 is -1 for a negative odd x in Java, so test "!= 0", not "== 1".
                if (x % 2 != 0) odd++;
            }
            boolean ok = odd >= 2 && odd % 2 == 0;                             // viz: count
            out.append(ok ? "YES" : "NO").append('\n');                       // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
