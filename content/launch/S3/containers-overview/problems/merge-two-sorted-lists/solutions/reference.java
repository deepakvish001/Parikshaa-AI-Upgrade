import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int m = readInt(in);
        // The sizes are known before the numbers, so plain int[] arrays fit: no boxing, O(1) a[i].
        int[] a = new int[n];
        int[] b = new int[m];
        for (int k = 0; k < n; k++) a[k] = readInt(in);
        for (int k = 0; k < m; k++) b[k] = readInt(in);
        StringBuilder out = new StringBuilder();
        int i = 0, j = 0;
        // Both lists are sorted, so the smallest number not yet taken is a[i] or b[j].
        while (i < n && j < m) {
            if (a[i] <= b[j]) {
                out.append(a[i]).append(' ');   // viz: take-a
                i++;
            } else {
                out.append(b[j]).append(' ');   // viz: take-b
                j++;
            }
        }
        // One list is used up; the rest of the other one is already in order.
        while (i < n) {
            out.append(a[i]).append(' ');   // viz: tail
            i++;
        }
        while (j < m) {
            out.append(b[j]).append(' ');   // viz: tail
            j++;
        }
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }

    // Reads one whole number, with an optional minus sign.
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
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
