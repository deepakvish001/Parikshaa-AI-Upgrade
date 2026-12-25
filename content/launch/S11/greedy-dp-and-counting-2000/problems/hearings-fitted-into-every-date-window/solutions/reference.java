import java.io.*;
import java.util.*;

public class Main {
    static long totalHearings(int T, int[] l, int[] r) {
        final long mod = 1000000007L;
        int n = l.length;
        long[] items = new long[n];
        for (int i = 0; i < n; i++) items[i] = ((long) l[i] << 30) | r[i];
        Arrays.sort(items);
        int[] keys = new int[n];
        long[] chain = new long[n];
        int size = 0, end = Integer.MAX_VALUE;
        long total = 0;
        for (int i = n - 1; i >= 0;) {
            int start = (int) (items[i] >> 30);
            if (size > 0) total = (total + chain[size - 1] % mod * (-keys[size - 1] - start)) % mod;
            while (i >= 0 && (int) (items[i] >> 30) == start) end = Math.min(end, (int) (items[i--] & ((1 << 30) - 1)));
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (keys[mid] < -end) lo = mid + 1;
                else hi = mid;
            }
            int after = lo - 1;
            long value = (long) T - end + 1 + (after >= 0 ? chain[after] : 0);
            keys[size] = -start;
            chain[size++] = value;  // viz: link
        }
        return (total + chain[size - 1] % mod * -keys[size - 1]) % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(totalHearings(T, l, r));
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
