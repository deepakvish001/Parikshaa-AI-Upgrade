import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th smallest price of a mirror piece, or -1.
    static long kthCheapest(String s, int[] price, long k) {
        int n = s.length(), size = 2 * n + 1;
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + price[s.charAt(i) - 'a'];
        char[] t = new char[size];
        Arrays.fill(t, '#');
        for (int i = 0; i < n; i++) t[2 * i + 1] = s.charAt(i);
        int[] d = new int[size];
        int center = 0, right = 0;
        long total = 0;
        for (int c = 0; c < size; c++) {
            int r = c < right ? Math.min(right - c, d[2 * center - c]) : 0;
            while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
            d[c] = r;
            if (c + r > right) { center = c; right = c + r; }
            total += (r + 1) / 2;
        }
        if (total < k) return -1;
        long low = 1, high = pre[n];
        while (low < high) {
            long mid = (low + high) / 2, cheap = 0;
            for (int c = 0; c < size; c++) {
                int first = c / 2 + 1, last = (c + d[c]) / 2;
                if (first > last) continue;
                long limit = (mid + pre[c - last] + pre[last]) / 2;
                int a = first, b = last + 1;
                while (a < b) {
                    int m = (a + b) >>> 1;
                    if (pre[m] <= limit) a = m + 1;
                    else b = m;
                }
                cheap += a - first;
            }
            if (cheap >= k) high = mid;  // viz: half
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[] price = new int[26];
        for (int i = 0; i < 26; i++) price[i] = in.nextInt();
        long k = in.nextLong();
        System.out.println(kthCheapest(s, price, k));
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
