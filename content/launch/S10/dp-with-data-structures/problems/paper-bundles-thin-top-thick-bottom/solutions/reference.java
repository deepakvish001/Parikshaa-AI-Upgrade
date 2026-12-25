import java.io.*;
import java.util.*;

public class Main {
    static long countBindings(int n, int[] t) {
        final long MOD = 1000000007L;
        int[] starts = new int[n + 1], taller = new int[n + 1];
        long[] running = new long[n + 2], ways = new long[n + 1];
        int size = 0, high = 0;
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            int x = t[i - 1];
            while (size > 0 && t[starts[size - 1] - 1] > x) size--;
            while (high > 0 && t[taller[high - 1] - 1] <= x) high--;
            int wall = high == 0 ? 0 : taller[high - 1];
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (starts[mid] <= wall) lo = mid + 1;
                else hi = mid;
            }
            ways[i] = (running[size] - running[lo] + MOD) % MOD;  // viz: take
            starts[size] = i;
            running[size + 1] = (running[size] + ways[i - 1]) % MOD;
            size++;
            taller[high++] = i;
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(countBindings(n, t));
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
