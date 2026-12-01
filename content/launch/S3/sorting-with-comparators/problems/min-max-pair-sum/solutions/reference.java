import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in);
        int[] a = new int[2 * n];
        for (int i = 0; i < 2 * n; i++) a[i] = nextInt(in);
        // int[] sorts small to big with no comparator: a[0] shortest, a[2n - 1] longest.
        Arrays.sort(a);   // viz: sort
        long best = 0;
        for (int i = 0; i < n; i++) {
            // The sum can reach 4 * 10^9: make it a long BEFORE adding.
            long s = (long) a[i] + a[2 * n - 1 - i];   // viz: pair
            if (s > best) {
                best = s;   // viz: better
            }
        }
        System.out.println(best);
    }

    static int nextInt(DataInputStream in) throws IOException {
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
