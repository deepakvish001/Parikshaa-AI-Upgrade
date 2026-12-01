import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), k = nextInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt(in);
        // Bug: the spread is computed in int. With 2 * 10^9 and -2 * 10^9 in 1 window,
        // lastKey() - firstKey() is 4 * 10^9, which wraps to a negative int.
        TreeMap<Integer, Integer> w = new TreeMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i >= k) {
                int y = a[i - k];
                int c = w.get(y);
                if (c == 1) w.remove(y);
                else w.put(y, c - 1);
            }
            w.merge(a[i], 1, Integer::sum);
            if (i >= k - 1) {
                int spread = w.lastKey() - w.firstKey();
                out.append(spread).append(i == n - 1 ? '\n' : ' ');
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
