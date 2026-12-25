import java.io.*;
import java.util.*;

public class Main {
    // return how many non-empty orders cost at most B when the costliest dish is free
    static long countOrders(int n, long B, long[] price) {
        Arrays.sort(price);
        int half = n / 2;
        long count = 0;
        long[] cheap = new long[1 << half];
        for (int i = 0; i < half; i++) {
            int m = 1 << i;
            for (int k = 0; k < m; k++) {
                if (cheap[k] <= B) count++;
                cheap[m + k] = cheap[k] + price[i];
            }
        }
        Arrays.sort(cheap);
        int size = 1 << (n - half);
        long[] bill = new long[size];
        long[] total = new long[size];
        for (int i = 0; i < n - half; i++) {
            int m = 1 << i;
            for (int k = 0; k < m; k++) {
                bill[m + k] = total[k];
                total[m + k] = total[k] + price[half + i];
            }
        }
        for (int k = 1; k < size; k++) {
            long room = B - bill[k];
            int lo = 0, hi = cheap.length;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (cheap[mid] <= room) lo = mid + 1;
                else hi = mid;
            }
            count += lo;  // viz: match
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long B = in.nextLong();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = in.nextLong();
        System.out.println(countOrders(n, B, price));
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
