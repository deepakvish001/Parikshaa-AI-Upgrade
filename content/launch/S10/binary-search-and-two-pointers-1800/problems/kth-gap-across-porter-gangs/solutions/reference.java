import java.io.*;
import java.util.*;

public class Main {
    static long closePairs(int[] v, int from, int to, int x) {
        long total = 0;
        int j = from;
        for (int i = from; i < to; i++) {
            while (v[i] - v[j] > x) j++;
            total += i - j;
        }
        return total;
    }

    // a[i] is the strength and g[i] the gang of porter i. Return the k-th gap or -1.
    static int kthGap(int n, long k, int[] a, int[] g) {
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (long) g[i] << 32 | a[i];
        Arrays.sort(keys);
        int[] grouped = new int[n];
        int[] start = new int[n + 1];
        int groups = 0;
        long allowed = (long) n * (n - 1) / 2;
        for (int i = 0; i < n; i++) {
            grouped[i] = (int) keys[i];
            if (i == 0 || keys[i] >> 32 != keys[i - 1] >> 32) start[groups++] = i;
        }
        start[groups] = n;
        for (int c = 0; c < groups; c++) {
            long size = start[c + 1] - start[c];
            allowed -= size * (size - 1) / 2;
        }
        if (k > allowed) return -1;
        int[] everyone = a.clone();
        Arrays.sort(everyone);
        int lo = 0, hi = everyone[n - 1] - everyone[0];
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long pairs = closePairs(everyone, 0, n, mid);
            for (int c = 0; c < groups; c++) pairs -= closePairs(grouped, start[c], start[c + 1], mid);
            if (pairs >= k) hi = mid;  // viz: test
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n], g = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) g[i] = in.nextInt();
        System.out.println(kthGap(n, k, a, g));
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
