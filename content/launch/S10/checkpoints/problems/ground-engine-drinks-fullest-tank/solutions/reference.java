import java.io.*;
import java.util.*;

public class Main {
    static long above(long[] a, long h) {
        long total = 0;
        for (long x : a) total += Math.max(0L, x - h);
        return total;
    }

    // Return {tank number from 1, litres left in it} for the k-th litre.
    static long[] kthLitre(long[] a, long k) {
        long low = 1, high = 1;
        for (long x : a) high = Math.max(high, x);
        while (low < high) {
            long mid = (low + high) / 2;
            if (above(a, mid) < k) high = mid;  // viz: probe
            else low = mid + 1;
        }
        long rest = k - above(a, low);
        for (int i = 0; i < a.length; i++) {
            if (a[i] >= low && --rest == 0) return new long[] {i + 1, low - 1};  // viz: take
        }
        return new long[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] answer = kthLitre(a, k);
        System.out.println(answer[0] + " " + answer[1]);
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
