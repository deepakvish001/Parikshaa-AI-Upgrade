import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = (int) readLong(in);
            long m = readLong(in);
            HashSet<Long> seen = new HashSet<>();
            for (int i = 0; i < n; i++) seen.add(readLong(in));
            long d = seen.size();                                              // viz: distinct
            // 1 change adds a new design only if some design repeats (d < n)
            // and some design from 1 to m is missing from the tray (d < m).
            long best = Math.min(d + 1, Math.min(n, m));
            out.append(best).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
        boolean neg = c == '-';
        if (neg) c = in.read();
        long x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return neg ? -x : x;
    }
}
