import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in), q = (int) nextLong(in);
        // ArrayDeque: add, peek and poll at both ends are O(1). On an empty deque peekFirst() and
        // pollFirst() return null, so we test isEmpty() first. k is a long; a turn makes k % size
        // moves front to back, or size - (k % size) moves back to front when that is shorter.
        ArrayDeque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) dq.addLast((int) nextLong(in));
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int op = nextOp(in);
            if (op == 'R') {
                long k = nextLong(in);
                if (!dq.isEmpty()) {
                    int size = dq.size();
                    long m = k % size;                                         // viz: turn
                    if (m <= size - m) {
                        for (long j = 0; j < m; j++) dq.addLast(dq.pollFirst());
                    } else {
                        for (long j = 0; j < size - m; j++) dq.addFirst(dq.pollLast());
                    }
                }
            } else if (op == 'A') {
                dq.addLast((int) nextLong(in));
            } else if (op == 'F') {
                out.append(dq.isEmpty() ? "EMPTY" : dq.peekFirst()).append('\n');   // viz: look
            } else {
                out.append(dq.isEmpty() ? "EMPTY" : dq.pollFirst()).append('\n');   // viz: leave
            }
        }
        System.out.print(out);
    }

    static int nextOp(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < 'A' || b > 'Z') b = in.read();
        return b;
    }

    static long nextLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        long value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return value;
    }
}
