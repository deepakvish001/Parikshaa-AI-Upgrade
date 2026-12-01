import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), w = nextInt(in);
        // ArrayDeque<Integer> is the queue: offerLast adds at the back, peekFirst reads the
        // oldest call, pollFirst removes it. The low edge t - w + 1 fits in int, but
        // front + w would not: 2 * 10^9 + 2 * 10^9 overflows, so never test it that way.
        ArrayDeque<Integer> q = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int t = nextInt(in);
            q.offerLast(t);                                                    // viz: arrive
            int low = t - w + 1;
            while (q.peekFirst() < low) {
                q.pollFirst();                                                 // viz: expire
            }
            out.append(q.size()).append('\n');                                 // viz: count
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
