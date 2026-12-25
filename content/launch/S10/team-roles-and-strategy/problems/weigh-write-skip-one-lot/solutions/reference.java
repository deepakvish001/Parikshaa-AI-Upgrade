import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i]: weighing and writing minutes of lot i+1. Return {minute, dropped lot}.
    static int[] skipOne(int[] a, int[] b) {
        int n = a.length;
        int[] value = new int[n];
        int[] after = new int[n + 1];
        int done = 0, rest = 0;
        for (int x : b) rest += x;
        for (int k = 0; k < n; k++) {
            done += a[k];
            value[k] = done + rest;  // viz: split
            rest -= b[k];
        }
        after[n] = -1000000000;
        for (int k = n - 1; k >= 0; k--) after[k] = Math.max(after[k + 1], value[k]);
        int before = -1000000000, best = Integer.MAX_VALUE, lot = 0;
        for (int j = 0; j < n; j++) {
            int end = Math.max(0, Math.max(before - b[j], after[j + 1] - a[j]));  // viz: drop
            if (end < best) { best = end; lot = j + 1; }
            before = Math.max(before, value[j]);
        }
        return new int[] {best, lot};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[] r = skipOne(a, b);
        System.out.println(r[0] + " " + r[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
