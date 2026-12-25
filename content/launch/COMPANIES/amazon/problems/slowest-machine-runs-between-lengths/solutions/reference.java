import java.io.*;
import java.util.*;

public class Main {
    static long tri(long m) {
        return m > 0 ? m * (m + 1) / 2 : 0;
    }

    static long upTo(long left, long right, long k) {
        return tri(k) - tri(k - left) - tri(k - right) + tri(k - left - right);
    }

    static long totalSpeed(int[] a, int lo, int hi) {
        int n = a.length;
        int[] st = new int[n + 1];
        int top = 0;
        long total = 0;
        for (int i = 0; i <= n; i++) {
            while (top > 0 && (i == n || a[st[top - 1]] >= a[i])) {
                int j = st[--top];
                int left = j - (top == 0 ? -1 : st[top - 1]);
                int right = i - j;
                long ways = upTo(left, right, hi) - upTo(left, right, lo - 1);
                total += a[j] * ways; // viz: add
            }
            st[top++] = i;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(totalSpeed(a, lo, hi));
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
