import java.io.*;
import java.util.*;

public class Main {
    static DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));

    static int nextInt() throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int v = 0;
        while (b >= '0' && b <= '9') {
            v = v * 10 + (b - '0');
            b = in.read();
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        int n = nextInt();
        // int[] holds plain numbers, so a[i] == b[i] compares values. (On Integer objects,
        // == would compare references.) The HashSet uses equals() inside, which is safe.
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextInt();
        for (int i = 0; i < n; i++) b[i] = nextInt();
        HashSet<Integer> inb = new HashSet<>(2 * n + 1);
        for (int v : b) inb.add(v);                                            // viz: build
        long same = 0, found = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] == b[i]) {
                same++;                                                        // viz: same
            }
            if (inb.contains(a[i])) {
                found++;                                                       // viz: found
            }
        }
        System.out.print(same + " " + found + "\n");
    }
}
