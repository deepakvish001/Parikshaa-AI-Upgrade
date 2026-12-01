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
            // A move swaps an even and an odd neighbour, so each kind keeps its order forever.
            int lastEven = 0, lastOdd = 0;
            boolean evOk = true, odOk = true;
            for (int i = 0; i < n; i++) {
                int x = nextInt();
                if (x % 2 == 0) {
                    if (x < lastEven) evOk = false;
                    lastEven = x;
                } else {
                    if (x < lastOdd) odOk = false;
                    lastOdd = x;
                }
            }
            boolean ok = evOk && odOk;                                         // viz: split
            out.append(ok ? "YES" : "NO").append('\n');                       // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
