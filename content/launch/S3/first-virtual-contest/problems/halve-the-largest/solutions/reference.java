import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = nextInt(in);
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = nextInt(in), k = nextInt(in);
            // PriorityQueue is a min-heap; reverseOrder() turns it into a max-heap.
            PriorityQueue<Long> pq = new PriorityQueue<>(Math.max(1, n), Collections.reverseOrder());
            for (int i = 0; i < n; i++) pq.add((long) nextInt(in));
            for (int j = 0; j < k; j++) {
                long x = pq.poll();
                long y = x / 2;
                pq.add(y);   // viz: halve
            }
            long total = 0;   // up to 10^5 * 10^9 = 10^14: needs long
            for (long v : pq) total += v;
            out.append(total).append('\n');   // viz: total
        }
        System.out.print(out);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return value;
    }
}
