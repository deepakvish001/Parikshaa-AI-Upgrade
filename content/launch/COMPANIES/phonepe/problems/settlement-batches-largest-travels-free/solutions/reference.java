import java.io.*;
import java.util.*;

public class Main {
    static long smallestHeaviest(long[] a, int k) {
        long sum = 0, biggest = 0;
        for (long size : a) {
            sum += size;
            biggest = Math.max(biggest, size);
        }
        long low = 0, high = sum - biggest;
        while (low < high) {
            long mid = (low + high) / 2;
            long total = 0, top = 0;
            int batches = 1;
            for (long size : a) {
                total += size;
                top = Math.max(top, size);
                if (total - top > mid) {
                    batches++;
                    total = top = size;
                }
            }
            if (batches <= k) high = mid;  // viz: guess
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(smallestHeaviest(a, k));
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
