import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in);
        // PriorityQueue is a MIN-heap by default. Collections.reverseOrder() makes it a max-heap,
        // so poll() gives the heaviest block. It compares the Long values themselves, so it never
        // overflows, unlike a hand-written (int) (b - a).
        PriorityQueue<Long> pq = new PriorityQueue<>(Collections.reverseOrder());
        for (int i = 0; i < n; i++) pq.add(nextLong(in));
        long smashes = 0;
        while (pq.size() >= 2) {
            long x = pq.poll();
            long y = pq.poll();
            smashes++;                                                         // viz: smash
            if (x != y) pq.add(x - y);                                         // viz: back
        }
        long last = pq.isEmpty() ? 0 : pq.peek();
        System.out.print(last + " " + smashes + "\n");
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
