import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        long[] pre = new long[8];
        for (int j = 0; j < 7; j++) pre[j + 1] = pre[j] + readLong(in);
        long week = pre[7];
        int q = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int qi = 0; qi < q; qi++) {
            long l = readLong(in);
            long r = readLong(in);
            // Days 1..r minus days 1..l-1 leaves days l..r, both included.
            long upto_r = (r / 7) * week + pre[(int) (r % 7)];                 // viz: upto-r
            long upto_l = ((l - 1) / 7) * week + pre[(int) ((l - 1) % 7)];     // viz: upto-l
            out.append(upto_r - upto_l).append('\n');                          // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static long readLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        long r = 0;
        while (b >= '0' && b <= '9') { r = r * 10 + (b - '0'); b = in.read(); }
        return r;
    }
}
