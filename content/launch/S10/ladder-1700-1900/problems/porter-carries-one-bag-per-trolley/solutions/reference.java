import java.io.*;
import java.util.*;

public class Main {
    static long smallestLimit(int n, int m, int[] w) {
        long low = 0, high = 0;
        for (int x : w) high += x;
        while (low < high) {
            long mid = (low + high) / 2, total = 0, top = 0;
            int used = 1;
            for (int x : w) {
                total += x;
                if (x > top) top = x;
                if (total - top > mid) {
                    used++;
                    total = top = x;
                }
            }
            if (used <= m) high = mid;  // viz: fits
            else low = mid + 1;  // viz: tight
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(smallestLimit(n, m, w));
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
