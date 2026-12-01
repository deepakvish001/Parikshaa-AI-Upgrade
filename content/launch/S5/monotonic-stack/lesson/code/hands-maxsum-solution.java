import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Sum of max(subarray) over all subarrays of a, modulo MOD.
    static long sumOfMaximums(int[] a) {
        int n = a.length;
        int[] st = new int[n];  // a plain int[] stack with a top counter
        int top = 0;
        long[] left = new long[n], right = new long[n];
        // left[i]: starts back to the previous value > a[i] (strictly bigger stops us).
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] <= a[i]) top--;
            left[i] = top == 0 ? i + 1 : i - st[top - 1];
            st[top++] = i;
        }
        // right[i]: ends up to the next value >= a[i] (an equal value also stops us).
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && a[st[top - 1]] < a[i]) top--;
            right[i] = top == 0 ? n - i : st[top - 1] - i;
            st[top++] = i;
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            long ways = left[i] * right[i] % MOD;      // left * right fits in long
            total = (total + a[i] % MOD * ways) % MOD;  // reduce before the next multiply
        }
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
