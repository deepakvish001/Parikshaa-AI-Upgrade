import java.io.*;
import java.util.*;

public class Main {
    // Return the number of allowed ways modulo 10^9 + 7.
    static long countSplits(int[] a) {
        final long mod = 1000000007L;
        int n = a.length, size = 0;
        int[] at = new int[n];
        long[] own = new long[n], equal = new long[n], prefix = new long[n + 2];
        prefix[1] = 1;
        long ways = 1, held = 0;
        for (int r = 0; r < n; r++) {
            int value = a[r];
            while (size > 0 && a[at[size - 1]] < value) {  // viz: pop
                size--;
                held = (held - own[size] + mod) % mod;
            }
            long same = ways;
            if (size > 0 && a[at[size - 1]] == value) same = (same + equal[size - 1]) % mod;
            at[size] = r;
            own[size] = ways;
            equal[size] = same;
            size++;
            held = (held + ways) % mod;
            int low = 0, high = size - 1;
            while (low < high) {
                int mid = (low + high) / 2;
                if (a[at[mid]] > value) low = mid + 1;
                else high = mid;
            }
            int after = low > 0 ? at[low - 1] + 1 : 0;
            ways = (held + prefix[r + 1] - prefix[after] - same + 2 * mod) % mod;  // viz: add
            prefix[r + 2] = (prefix[r + 1] + ways) % mod;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countSplits(a));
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
