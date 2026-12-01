import java.io.*;
import java.util.*;

public class Main {
    static long cap, load;

    static long freeSeats() {
        return cap - load;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) readLong(in);
        cap = readLong(in);
        load = 0;
        long peak = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            long d = readLong(in), u = readLong(in);
            // First get off, then board as many as fit. long, because load + u can pass int.
            load -= d;                                                         // viz: off
            long board = Math.min(u, freeSeats());
            long left = u - board;
            load += board;
            peak = Math.max(peak, load);
            out.append(left);                                                  // viz: board
            out.append(i + 1 < n ? ' ' : '\n');
        }
        out.append(peak).append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    // Reads the next non-negative integer, skipping spaces and newlines.
    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        long x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return x;
    }
}
