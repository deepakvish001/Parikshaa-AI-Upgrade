import java.io.*;
import java.util.*;

public class Main {
    // first position in a[0..size-1] holding a value >= key
    static int lower(int[] a, int size, int key) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < key) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // m[0..n-1] are the memories, low and high are L and K. Return the count modulo 1000000007.
    static long drainPlans(int[] m, int low, int high) {
        final long mod = 1000000007;
        int n = m.length, t = 0, s = 0;
        long[] ways = new long[n + 1], total = new long[n + 1];
        int[] tall = new int[n], small = new int[n];
        ways[0] = 1;
        for (int end = 1; end <= n; end++) {
            int value = m[end - 1];
            while (t > 0 && m[tall[t - 1] - 1] <= value) t--;
            tall[t++] = end;
            total[t] = (total[t - 1] + ways[end - 1]) % mod;
            while (s > 0 && m[small[s - 1] - 1] > value) s--;
            int wall = s == 0 ? 0 : small[s - 1];
            small[s++] = end;
            int left = lower(tall, t, Math.max(wall + 1, end - high + 1));
            int right = lower(tall, t, end - low + 2);
            if (right > left) {
                ways[end] = (total[right] - total[left] + mod) % mod;  // viz: add
            } else {
                ways[end] = 0;  // viz: none
            }
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), low = in.nextInt(), high = in.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = in.nextInt();
        System.out.println(drainPlans(m, low, high));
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
