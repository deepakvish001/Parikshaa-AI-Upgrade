import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in), q = (int) nextLong(in);
        // Bug: turns by k % dq.size() without checking for an empty roster. When every guard
        // has left, dq.size() is 0 and k % 0 throws ArithmeticException: / by zero.
        ArrayDeque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) dq.addLast((int) nextLong(in));
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int op = nextOp(in);
            if (op == 'R') {
                long k = nextLong(in);
                int size = dq.size();
                long m = k % size;
                if (m <= size - m) {
                    for (long j = 0; j < m; j++) dq.addLast(dq.pollFirst());
                } else {
                    for (long j = 0; j < size - m; j++) dq.addFirst(dq.pollLast());
                }
            } else if (op == 'A') {
                dq.addLast((int) nextLong(in));
            } else if (op == 'F') {
                out.append(dq.isEmpty() ? "EMPTY" : dq.peekFirst()).append('\n');
            } else {
                out.append(dq.isEmpty() ? "EMPTY" : dq.pollFirst()).append('\n');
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
