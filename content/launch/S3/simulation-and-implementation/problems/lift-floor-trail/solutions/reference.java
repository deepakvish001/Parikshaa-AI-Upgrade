import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        long pos = readLong(in);
        int b = (int) readLong(in);
        int direction = 1;  // +1 up, -1 down
        long dist = 0;      // can pass 2^31
        StringBuilder trail = new StringBuilder();
        for (int i = 0; i < b; i++) {
            int k = (int) readLong(in);
            long[] levels = new long[k];
            for (int j = 0; j < k; j++) levels[j] = readLong(in);
            Arrays.sort(levels);
            long[] order = new long[k];
            int m = 0;
            for (int j = 0; j < k; j++) if (levels[j] == pos) { order[m++] = pos; break; }
            int lo = m;
            if (direction == 1) {
                m = addAbove(levels, pos, order, m);
                m = addBelow(levels, pos, order, m);
            } else {
                m = addBelow(levels, pos, order, m);
                m = addAbove(levels, pos, order, m);
            }
            for (int j = 0; j < m; j++) {
                long v = order[j];
                if ((v - pos) * direction < 0) {
                    direction = -direction;                                    // viz: turn
                }
                dist += Math.abs(v - pos);
                pos = v;
                trail.append(v).append(' ');                                   // viz: stop
            }
        }
        trail.setLength(trail.length() - 1);
        StringBuilder out = new StringBuilder();
        out.append(dist).append('\n').append(trail).append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    // Distinct levels above pos, nearest first (levels is sorted).
    static int addAbove(long[] levels, long pos, long[] order, int m) {
        for (int j = 0; j < levels.length; j++)
            if (levels[j] > pos && (j == 0 || levels[j] != levels[j - 1])) order[m++] = levels[j];
        return m;
    }

    // Distinct levels below pos, nearest first.
    static int addBelow(long[] levels, long pos, long[] order, int m) {
        for (int j = levels.length - 1; j >= 0; j--)
            if (levels[j] < pos && (j == levels.length - 1 || levels[j] != levels[j + 1])) order[m++] = levels[j];
        return m;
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
