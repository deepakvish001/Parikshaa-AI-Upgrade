import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[m];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < m; i++) b[i] = in.nextLong();
        // Encode (code, menu place) in one long: code * S + place, with S > every place.
        // Sorting these longs sorts by code, and a binary search finds a code's place.
        final long S = 1L << 17;
        long[] menu = new long[m];
        for (int i = 0; i < m; i++) menu[i] = b[i] * S + i;
        Arrays.sort(menu);
        // A menu dish gets its place 0..m-1; any other dish gets m + code (larger, ordered by code).
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) {
            long x = a[i];
            int lo = 0, hi = m;  // first index with menu[idx] >= x * S
            while (lo < hi) {
                int mid = (lo + hi) >>> 1;
                if (menu[mid] < x * S) lo = mid + 1;
                else hi = mid;
            }
            long k = (lo < m && menu[lo] / S == x) ? menu[lo] % S : m + x;
            keys[i] = k;  // viz: key
        }
        Arrays.sort(keys);  // viz: sorted
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            long k = keys[i];
            if (i > 0) out.append(' ');
            out.append(k < m ? b[(int) k] : k - m);
        }
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
