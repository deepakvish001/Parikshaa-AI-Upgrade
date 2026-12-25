import java.io.*;
import java.util.*;

public class Main {
    // Return the number of valid ways modulo 1000000007.
    static long countCuts(int[] s) {
        long mod = 1000000007;
        long ways = 1;
        int n = s.length;
        int[] starts = new int[n], faster = new int[n];
        long[] sums = new long[n + 1];
        int top = 0, high = 0;
        for (int i = 0; i < n; i++) {
            while (high > 0 && s[faster[high - 1]] <= s[i]) high--;
            int wall = high == 0 ? -1 : faster[high - 1];
            faster[high++] = i;
            while (top > 0 && s[starts[top - 1]] > s[i]) top--;
            starts[top++] = i;
            sums[top] = (sums[top - 1] + ways) % mod;
            int lo = 0, hi = top;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (starts[mid] <= wall) lo = mid + 1;
                else hi = mid;
            }
            ways = (sums[top] - sums[lo] + mod) % mod;  // viz: boat
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(countCuts(s));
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
