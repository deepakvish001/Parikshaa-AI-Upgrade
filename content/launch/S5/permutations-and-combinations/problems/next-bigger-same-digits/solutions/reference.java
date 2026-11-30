import java.io.*;
import java.util.*;

public class Main {
    // d holds the digits. Changes d into the next arrangement in dictionary order and
    // returns true, or returns false (d unchanged) if d is already the largest.
    // Java has no next_permutation, so we write the three steps ourselves.
    static boolean nextPerm(char[] d) {
        int p = d.length - 2;
        while (p >= 0 && d[p] >= d[p + 1]) p--;
        if (p < 0) {
            return false;  // viz: none
        }
        int q = d.length - 1;
        while (d[q] <= d[p]) q--;
        char tmp = d[p];
        d[p] = d[q];
        d[q] = tmp;  // viz: swap
        for (int i = p + 1, j = d.length - 1; i < j; i++, j--) {
            char c = d[i];
            d[i] = d[j];
            d[j] = c;
        }
        return true;  // viz: tail
    }

    // The smallest number bigger than n with the same digits, or -1.
    static long nextBigger(long n) {
        char[] d = Long.toString(n).toCharArray();
        if (!nextPerm(d)) return -1;
        return Long.parseLong(new String(d));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) out.append(nextBigger(in.nextLong())).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
