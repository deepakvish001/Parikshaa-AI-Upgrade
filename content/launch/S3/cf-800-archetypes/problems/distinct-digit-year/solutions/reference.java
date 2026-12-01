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

    static boolean distinctDigits(int v) {
        boolean[] seen = new boolean[10];
        while (v > 0) {
            int d = v % 10;
            if (seen[d]) return false;
            seen[d] = true;
            v /= 10;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int y = nextInt();
            int p = y - 1;
            while (p >= 1 && !distinctDigits(p)) p--;
            int before = p >= 1 ? p : -1;                                      // viz: before
            int q = y + 1;
            while (!distinctDigits(q)) q++; // ends by 9012
            out.append(before).append(' ').append(q).append('\n');             // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
