import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in);
        // Bug: a max-heap comparator by subtraction. A comparator must return an int, so the long
        // difference b - a is cast to int; for weights 3 * 10^9 apart the cast flips the sign.
        PriorityQueue<Long> pq = new PriorityQueue<>((a, b) -> (int) (b - a));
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
