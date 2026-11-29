import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in);
        long[] a = new long[n];   // long: a sum of 2 values up to 2 * 10^9 does not fit in int
        for (int i = 0; i < n; i++) a[i] = nextLong(in);
        HashMap<Long, Integer> first = new HashMap<>(n * (n - 1) + 2);   // sum -> first pair, packed as k * n + l
        for (int j = 0; j < n; j++) {
            for (int i = 0; i < j; i++) {
                long s = a[i] + a[j];
                Integer got = first.get(s);
                if (got == null) {
                    first.put(s, i * n + j);   // viz: store
                    continue;
                }
                int k = got / n, l = got % n;   // viz: clash
                if (k != i && k != j && l != i && l != j) {
                    System.out.println("YES\n" + (k + 1) + " " + (l + 1) + " " + (i + 1) + " " + (j + 1));   // viz: found
                    return;
                }
            }
        }
        System.out.println("NO");   // viz: none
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
