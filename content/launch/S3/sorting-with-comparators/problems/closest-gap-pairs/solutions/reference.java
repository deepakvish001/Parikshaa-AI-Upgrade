import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt(in);
        // int[] sorts small to big with no comparator; that is the order we want.
        Arrays.sort(a);   // viz: sort
        // A gap can be 4 * 10^9: make it a long BEFORE subtracting, or the int result wraps.
        long best = (long) a[1] - a[0];   // viz: start
        int[] pairs = new int[n];
        int count = 0;
        for (int i = 0; i + 1 < n; i++) {
            long gap = (long) a[i + 1] - a[i];   // viz: gap
            if (gap < best) {
                best = gap;
                pairs[0] = i;
                count = 1;   // viz: new
            } else if (gap == best) {
                pairs[count++] = i;   // viz: tie
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(best).append(' ').append(count).append('\n');
        for (int p = 0; p < count; p++) {
            int i = pairs[p];
            out.append(a[i]).append(' ').append(a[i + 1]).append('\n');
        }
        System.out.print(out);
    }

    static int nextInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = b == '-';
        if (neg) b = in.read();
        int value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return neg ? -value : value;
    }
}
