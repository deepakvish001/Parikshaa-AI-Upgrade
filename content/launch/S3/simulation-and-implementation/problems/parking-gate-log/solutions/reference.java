import java.io.*;
import java.util.*;

public class Main {
    static final int WAITING = 1, PARKED = 2, GONE = 3;
    static long[] got;
    static int[] state;

    static void park(int x, long t) {
        state[x] = PARKED;
        got[x] = t;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int c = (int) readLong(in), q = (int) readLong(in);
        got = new long[q + 1];
        state = new int[q + 1];
        int[] line = new int[q + 1];          // waiting cars; head..tail-1 is the line
        int head = 0, tail = 0, cars = 0, freeSpaces = c;
        for (int i = 0; i < q; i++) {
            int type = readType(in);
            if (type == 'A') {
                long t = readLong(in);
                int x = ++cars;
                got[x] = -1;
                state[x] = WAITING;
                if (freeSpaces > 0) {
                    freeSpaces--;
                    park(x, t);                                                // viz: park
                } else {
                    line[tail++] = x;                                          // viz: wait
                }
            } else {
                int x = (int) readLong(in);
                long t = readLong(in);
                if (state[x] == WAITING) {
                    state[x] = GONE;                                           // viz: giveup
                    continue;
                }
                state[x] = GONE;
                while (head < tail && state[line[head]] == GONE) head++;
                if (head < tail) {
                    int y = line[head++];
                park(y, t);                                                    // viz: handover
                } else {
                    freeSpaces++;                                              // viz: free
                }
            }
        }
        StringBuilder out = new StringBuilder();
        for (int x = 1; x <= cars; x++) out.append(got[x]).append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static int readType(DataInputStream in) throws IOException {
        int b = in.read();
        while (b == ' ' || b == '\n' || b == '\r') b = in.read();
        return b;
    }

    static long readLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        long v = 0;
        while (b >= '0' && b <= '9') {
            v = v * 10 + (b - '0');
            b = in.read();
        }
        return v;
    }
}
