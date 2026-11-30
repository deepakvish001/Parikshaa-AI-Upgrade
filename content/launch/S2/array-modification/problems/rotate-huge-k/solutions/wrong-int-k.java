import java.io.*;
import java.util.*;

public class Main {
    // Reverse boxes lo to hi of a in place, with two indexes walking inwards.
    static void reverseRange(int[] a, int lo, int hi) {
        while (lo < hi) {
            int tmp = a[lo];
            a[lo] = a[hi];
            a[hi] = tmp;
            lo++;
            hi--;
        }
    }

    // Wrong: the method is right, but main reads k with in.nextInt(). Any k above 2147483647
    // does not fit in an int, so Integer.parseInt throws NumberFormatException.
    static void rotateHuge(int[] a, int k, char d) {
        int n = a.length;
        int s = k % n;
        if (d == 'R') {
            s = (n - s) % n;
        }
        reverseRange(a, 0, s - 1);
        reverseRange(a, s, n - 1);
        reverseRange(a, 0, n - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int k = in.nextInt();
            char d = in.next().charAt(0);
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            rotateHuge(a, k, d);
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(a[i]);
            }
            out.append('\n');
        }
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
