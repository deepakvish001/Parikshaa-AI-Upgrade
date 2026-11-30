import java.io.*;
import java.util.*;

public class Main {
    // A deliberate primitive choice: int[] holds 10^5 values in 400 KB, sorts fast,
    // and a[j] == a[i] compares numbers. With Integer[] the same == would compare
    // boxes, which is only right for values in the cache, -128..127.
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = readInt(in);
        Arrays.sort(a);   // viz: sort
        int best = a[0], bestCount = 0;
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && a[j] == a[i]) j++;
            int value = a[i];
            int count = j - i;   // viz: run
            if (count > bestCount) {
                best = value;
                bestCount = count;   // viz: best
            }
            i = j;
        }
        System.out.print(best + " " + bestCount + "\n");
    }

    // Reads one whole number, with an optional minus sign.
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c == ' ' || c == '\n' || c == '\r' || c == '\t') c = in.read();
        boolean negative = false;
        if (c == '-') {
            negative = true;
            c = in.read();
        }
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return negative ? -value : value;
    }
}
