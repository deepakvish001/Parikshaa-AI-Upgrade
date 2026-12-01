import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Sum of max(subarray) over all subarrays of a, modulo MOD.
    static long sumOfMaximums(int[] a) {
        int n = a.length;
        int[] st = new int[n];  // a plain int[] stack with a top counter
        int top = 0;
        long total = 0;
        // TODO: for each i, find left[i] (how many starts) and right[i] (how many ends)
        // for which a[i] is the maximum. Stop at a bigger value on one side and at a
        // bigger-or-equal value on the other, so equal values are counted once.
        // TODO: add a[i] * left[i] * right[i] to total, reducing modulo MOD.
        return total;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = readInt(in);
        System.out.println(sumOfMaximums(a));
    }

    // Reads the next non-negative integer from the input.
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return x;
    }
}
