import java.io.*;
import java.util.*;

public class Main {
    // Return the number of ways modulo 1000000007.
    static long shiftSplits(int[] bill) {
        final long mod = 1000000007;
        int n = bill.length;
        long ways = 1;
        int[] starts = new int[n];
        int[] high = new int[n];
        long[] sums = new long[n + 1];
        int size = 0, tall = 0;
        for (int i = 0; i < n; i++) {
            int x = bill[i];
            while (size > 0 && bill[starts[size - 1]] > x) size--;
            starts[size++] = i;
            sums[size] = (sums[size - 1] + ways) % mod;  // viz: open
            while (tall > 0 && bill[high[tall - 1]] <= x) tall--;
            int wall = tall == 0 ? -1 : high[tall - 1];
            high[tall++] = i;
            int low = 0, top = size;
            while (low < top) {
                int mid = (low + top) / 2;
                if (starts[mid] > wall) top = mid;
                else low = mid + 1;
            }
            ways = (sums[size] - sums[low] + mod) % mod;  // viz: count
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] bill = new int[n];
        for (int i = 0; i < n; i++) bill[i] = in.nextInt();
        System.out.println(shiftSplits(bill));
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
