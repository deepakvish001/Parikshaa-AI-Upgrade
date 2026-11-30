import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), q = nextInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt(in);
        Arrays.sort(a);                                                        // viz: sort
        // Java has no unique: 1 pass keeps a value only when it differs from the last kept one.
        int d = 0;
        for (int i = 0; i < n; i++) {
            if (d == 0 || a[d - 1] != a[i]) a[d++] = a[i];                     // viz: keep
        }
        StringBuilder out = new StringBuilder();
        out.append(d).append('\n');
        for (int i = 0; i < d; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n');
        for (int j = 0; j < q; j++) {
            int x = nextInt(in);
            // Search only the first d slots. A result >= 0 is the index of x; a negative result
            // means x is missing.
            int i = Arrays.binarySearch(a, 0, d, x);
            out.append(i >= 0 ? String.valueOf(i + 1) : "ABSENT").append('\n');  // viz: ask
        }
        System.out.print(out);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0') c = in.read();
        int r = 0;
        while (c >= '0') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return r;
    }
}
