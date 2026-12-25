import java.io.*;
import java.util.*;

public class Main {
    // Count the cuts of a into safe groups, modulo 1000000007.
    static long countPlans(int n, int[] a) {
        long mod = 1000000007;
        long[] prefix = new long[n + 1];
        prefix[0] = 1;
        int[] index = new int[n + 1], before = new int[n + 1];
        long[] sum = new long[n + 1], group = new long[n + 1];
        int size = 0;
        long way = 1;
        for (int r = 1; r <= n; r++) {
            int x = a[r - 1];
            while (size > 0 && a[index[size - 1] - 1] < x) {
                size--;  // viz: pop
            }
            long total = way, same = way;
            int heavier = 0;
            if (size > 0) {
                total = (sum[size - 1] + way) % mod;
                if (a[index[size - 1] - 1] == x) {
                    same = (group[size - 1] + way) % mod;
                    heavier = before[size - 1];
                } else {
                    heavier = index[size - 1];
                }
            }
            index[size] = r;
            sum[size] = total;
            group[size] = same;
            before[size] = heavier;
            size++;
            long ends = prefix[r - 1] - (heavier > 0 ? prefix[heavier - 1] : 0);
            way = ((ends + total - same) % mod + mod) % mod;
            prefix[r] = (prefix[r - 1] + way) % mod;  // viz: add
        }
        return way;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countPlans(n, a));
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
