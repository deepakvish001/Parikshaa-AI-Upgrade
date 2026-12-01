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
            int[] odd = new int[n], ex = new int[n];
            for (int i = 0; i < n; i++) {
                int x = nextInt();
                // Write x = odd * 2^e with an odd part. Doubling only raises e.
                int e = 0;
                while (x % 2 == 0) { x /= 2; e++; }
                odd[i] = x; ex[i] = e;                                         // viz: strip
            }
            boolean same = true;
            int top = 0;
            for (int i = 0; i < n; i++) {
                if (odd[i] != odd[0]) same = false;
                top = Math.max(top, ex[i]);
            }
            long moves = 0;
            for (int i = 0; i < n; i++) moves += top - ex[i];
            out.append(same ? Long.toString(moves) : "-1").append('\n');      // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
