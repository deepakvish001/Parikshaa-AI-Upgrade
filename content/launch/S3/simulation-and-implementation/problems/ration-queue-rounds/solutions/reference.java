import java.io.*;
import java.util.*;

public class Main {
    static long visits(long need, long k) {
        return (need + k - 1) / k;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) readLong(in);
        long k = readLong(in);
        // Key = round * 2^20 + position: sorting the keys sorts by round, then by position.
        long[] key = new long[n];
        for (int i = 0; i < n; i++) {
            long v = visits(readLong(in), k);                                  // viz: visits
            key[i] = (v << 20) | (i + 1);
        }
        Arrays.sort(key);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            long who = key[i] & ((1 << 20) - 1);
            out.append(who);                                                   // viz: finish
        }
        out.append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        long v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = in.read();
        }
        return v;
    }
}
