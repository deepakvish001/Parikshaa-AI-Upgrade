import java.io.*;
import java.util.*;

public class Main {
    static DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));

    static int nextInt() throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = b == '-';
        if (neg) b = in.read();
        int v = 0;
        while (b >= '0' && b <= '9') {
            v = v * 10 + (b - '0');
            b = in.read();
        }
        return neg ? -v : v;
    }

    public static void main(String[] args) throws IOException {
        int q = nextInt();
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int k = nextInt();
            int[] a = new int[k];
            for (int i = 0; i < k; i++) a[i] = nextInt();
            int rises = 0;
            // a.length is a signed int, so a.length - 1 is -1 for an empty array and the loop
            // does not run. Java has no unsigned size; this loop is safe either way.
            for (int i = 0; i < a.length - 1; i++) {
                if (a[i] < a[i + 1]) {
                    rises++;                                                   // viz: rise
                }
            }
            out.append(rises).append('\n');                                    // viz: answer
        }
        System.out.print(out);
    }
}
