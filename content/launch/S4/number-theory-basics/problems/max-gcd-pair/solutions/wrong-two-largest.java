import java.io.*;
import java.util.*;

// Mistake: assumes the 2 longest ribbons give the largest gcd, and prints their gcd and positions.
// For 8 12 9 7 it picks 12 and 9 (gcd 3), but 8 and 12 have gcd 4.
public class Main {
    static int euclid(int x, int y) {
        while (y != 0) { int t = x % y; x = y; y = t; }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int b1 = -1, b2 = -1;
        for (int i = 0; i < n; i++) {
            if (b1 < 0 || a[i] > a[b1]) { b2 = b1; b1 = i; }
            else if (b2 < 0 || a[i] > a[b2]) b2 = i;
        }
        int i = Math.min(b1, b2), j = Math.max(b1, b2);
        System.out.println(euclid(a[i], a[j]) + " " + (i + 1) + " " + (j + 1));
    }
}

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
