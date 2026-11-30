import java.io.*;
import java.util.*;

public class Main {
    // Bug: tests "too old" as front + w <= t in int. With front = 1.5 * 10^9 and
    // w = 2 * 10^9 the sum passes 2^31 - 1 and wraps to a negative number, so calls that are
    // still in the window are thrown out. (t - w + 1 >= -1999999998 fits; the sum does not.)
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), w = nextInt(in);
        ArrayDeque<Integer> q = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int t = nextInt(in);
            q.offerLast(t);
            while (!q.isEmpty() && q.peekFirst() + w <= t) q.pollFirst();
            out.append(q.size()).append('\n');
        }
        System.out.print(out);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int ret = 0, b = in.read();
        while (b < '0') b = in.read();
        while (b >= '0') {
            ret = ret * 10 + (b - '0');
            b = in.read();
        }
        return ret;
    }
}
