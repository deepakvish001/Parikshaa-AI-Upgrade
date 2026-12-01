import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in);
        // blocks maps the start of each busy block to its end. floorEntry(l) is the block with the
        // largest start <= l: the only earlier block that can reach l. Swallowed blocks are
        // removed through the iterator (it.remove()), never with blocks.remove() inside the loop.
        // The total can be 4 * 10^9 + 1: long.
        TreeMap<Long, Long> blocks = new TreeMap<>();
        long total = 0;
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            long l = nextLong(in), r = nextLong(in);
            long from = l;
            Map.Entry<Long, Long> before = blocks.floorEntry(l);
            if (before != null && before.getValue() >= l - 1)
                from = before.getKey();   // viz: back
            Iterator<Map.Entry<Long, Long>> it = blocks.tailMap(from, true).entrySet().iterator();
            while (it.hasNext()) {
                Map.Entry<Long, Long> e = it.next();
                long s = e.getKey(), f = e.getValue();
                if (s > r + 1) break;
                l = Math.min(l, s);
                r = Math.max(r, f);
                total -= f - s + 1;
                it.remove();   // viz: eat
            }
            blocks.put(l, r);
            total += r - l + 1;
            out.append(blocks.size()).append(' ').append(total).append('\n');   // viz: put
        }
        System.out.print(out);
    }

    private static long nextLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = false;
        if (b == '-') {
            neg = true;
            b = in.read();
        }
        long value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return neg ? -value : value;
    }
}
