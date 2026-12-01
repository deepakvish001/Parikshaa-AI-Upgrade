import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            // long, not int: n * (n - 1) reaches about 10^18.
            long n = readLong(in);
            long m = readLong(in);
            long all_pairs = n * (n - 1) / 2;                                  // viz: all
            long block_pairs = m * (m - 1) / 2;                                // viz: block
            out.append(all_pairs - block_pairs).append('\n');                  // viz: answer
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
