import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the number of boxes sold on day i + 1. Return the number of trusted stretches.
    static long trustedStretches(int n, long k, int[] a) {
        long total = 0, s = 0;
        int left = 0, x = 0;
        for (int right = 0; right < n; right++) {
            s += a[right];  // viz: grow
            x ^= a[right];
            while (s - x > k) {
                s -= a[left];  // viz: shrink
                x ^= a[left];
                left++;
            }
            total += right - left + 1;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(trustedStretches(n, k, a));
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
