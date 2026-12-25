import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of packs.
    static long mostPacks(long k, long[] stock) {
        long total = 0;
        for (long s : stock) total += s;
        long low = 0, high = total / k;
        while (low < high) {
            long mid = (low + high + 1) / 2;
            long usable = 0;
            for (long s : stock) usable += Math.min(s, mid);
            if (usable >= mid * k) {  // viz: try
                low = mid;
            } else {
                high = mid - 1;
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] stock = new long[n];
        for (int i = 0; i < n; i++) stock[i] = in.nextLong();
        System.out.println(mostPacks(k, stock));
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
