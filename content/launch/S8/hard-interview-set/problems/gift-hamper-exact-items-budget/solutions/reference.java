import java.io.*;
import java.util.*;

public class Main {
    static long[][] bySize(long[] items) {
        int m = items.length;
        int[] size = new int[m + 1];
        for (int mask = 0; mask < (1 << m); mask++) size[Integer.bitCount(mask)]++;
        long[][] groups = new long[m + 1][];
        for (int c = 0; c <= m; c++) groups[c] = new long[size[c]];
        int[] at = new int[m + 1];
        for (int mask = 0; mask < (1 << m); mask++) {
            long s = 0;
            for (int i = 0; i < m; i++)
                if ((mask >> i & 1) == 1) s += items[i];
            int c = Integer.bitCount(mask);
            groups[c][at[c]++] = s;
        }
        for (long[] g : groups) Arrays.sort(g);
        return groups;
    }

    static int below(long[] a, long x) {
        int l = 0, r = a.length;
        while (l < r) {
            int mid = (l + r) / 2;
            if (a[mid] < x) l = mid + 1;
            else r = mid;
        }
        return l;
    }

    static long countHampers(long[] price, int k, long lo, long hi) {
        int half = price.length / 2;
        long[][] left = bySize(Arrays.copyOfRange(price, 0, half));
        long[][] right = bySize(Arrays.copyOfRange(price, half, price.length));
        long total = 0;
        for (int c = 0; c < left.length; c++) {
            if (k - c < 0 || k - c >= right.length) continue;
            long[] other = right[k - c];
            for (long s : left[c]) {
                total += below(other, hi - s + 1) - below(other, lo - s);  // viz: match
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long lo = in.nextLong(), hi = in.nextLong();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = in.nextLong();
        System.out.println(countHampers(price, k, lo, hi));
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
