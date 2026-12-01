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
        while (c < '0' || c > '9') c = readByte();
        int v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = readByte();
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int x = nextInt(), y = nextInt();
            int d = x - y;                                                     // viz: diff
            if (d > 1 || d < -1) {
                out.append("NO\n");
            } else {
                char first = x >= y ? 'a' : 'b', second = x >= y ? 'b' : 'a';
                out.append("YES\n");
                for (int i = 0; i < x + y; i++) out.append(i % 2 == 0 ? first : second); // 1 StringBuilder
                out.append('\n');
            }                                                                  // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
