import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int q = readInt(in);
        // ArrayDeque has O(1) ends but no get(i); ArrayList has get(i) but add(0, x) is O(size);
        // LinkedList has O(1) ends but get(i) walks the list. So: 1 int[] of size 2q + 1, with the
        // sequence in buf[head .. tail). It starts empty in the middle, and at most q pushes happen
        // on each side, so head never goes below 0 and tail never passes 2q.
        int[] buf = new int[2 * q + 1];
        int head = q;
        int tail = q;
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int a = readOp(in);
            if (a == 'P') {
                int x = readInt(in);
                head--;
                buf[head] = x;   // viz: pf
            } else if (a == 'Q') {
                int x = readInt(in);
                buf[tail] = x;
                tail++;   // viz: pb
            } else if (a == 'g') {
                int i = readInt(in);
                out.append(buf[head + i - 1]).append('\n');   // viz: get
            } else if (a == 'O') {
                head++;   // viz: of
            } else {
                tail--;   // viz: ob
            }
        }
        System.out.print(out);
    }

    // Reads 1 operation name: 'P' for pf, 'Q' for pb, 'g' for get, 'O' for of, 'B' for ob.
    static int readOp(DataInputStream in) throws IOException {
        int c = in.read();
        while (c == ' ' || c == '\n' || c == '\r') c = in.read();
        int first = c;
        int second = in.read();
        c = second;
        while (c > ' ') c = in.read();
        if (first == 'g') return 'g';
        if (first == 'p') return second == 'f' ? 'P' : 'Q';
        return second == 'f' ? 'O' : 'B';
    }

    // Reads one whole number (no minus sign in this problem).
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
