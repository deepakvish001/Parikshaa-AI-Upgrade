import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in);
        // Bug: new PriorityQueue<>() is a MIN-heap, so poll() gives the LIGHTEST blocks and the
        // game smashes the wrong pair every time.
        PriorityQueue<Long> pq = new PriorityQueue<>();
        for (int i = 0; i < n; i++) pq.add(nextLong(in));
        long smashes = 0;
        while (pq.size() >= 2) {
            long x = pq.poll();
            long y = pq.poll();
            smashes++;
            if (x != y) pq.add(x - y);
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
