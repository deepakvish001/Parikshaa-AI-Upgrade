import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int m = nextInt(in);
        // TreeSet<Integer> keeps the different prices sorted: add ignores a price it already
        // has, size() is the count, first() the smallest, last() the largest, and a for-each
        // walks it in increasing order. Every operation is O(log n).
        TreeSet<Integer> prices = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < m; i++) {
            int c = nextInt(in);
            for (int j = 0; j < c; j++) {
                int p = nextInt(in);
                prices.add(p);                                                 // viz: new
            }
            out.append(prices.size()).append(' ').append(prices.first()).append(' ')
               .append(prices.last()).append('\n');                            // viz: report
        }
        boolean firstOne = true;
        for (int p : prices) {
            if (!firstOne) out.append(' ');
            out.append(p);
            firstOne = false;
        }
        out.append('\n');                                                      // viz: final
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
