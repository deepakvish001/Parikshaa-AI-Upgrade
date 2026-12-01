import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), k = nextInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt(in);
        // Java has no multiset. TreeMap value -> copies in the window: firstKey() is the smallest
        // value and lastKey() the largest. A key leaves only with its last copy. The spread is
        // computed in long, because it can reach 4 * 10^9.
        TreeMap<Integer, Integer> w = new TreeMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i >= k) {
                int y = a[i - k];
                int c = w.get(y);
                if (c == 1) {
                    w.remove(y);                                               // viz: leave
                } else {
                    w.put(y, c - 1);                                           // viz: leave
                }
            }
            w.merge(a[i], 1, Integer::sum);
            if (i >= k - 1) {
                long spread = (long) w.lastKey() - w.firstKey();
                out.append(spread).append(i == n - 1 ? '\n' : ' ');           // viz: spread
            }
        }
        System.out.print(out);
    }

    static int nextInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = b == '-';
        if (neg) b = in.read();
        long value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return (int) (neg ? -value : value);
    }
}
