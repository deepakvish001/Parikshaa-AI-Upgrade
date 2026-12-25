import java.io.*;
import java.util.*;

public class Main {
    static int bound(long[] keys, int count, long x) {
        int lo = 0, hi = count;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (keys[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // d and c have n values. Return the largest total of coins.
    static long maxCoins(int n, long L, long H, int G, long[] d, long[] c) {
        long[] keys = d.clone();
        Arrays.sort(keys);
        int count = 0;
        for (int i = 0; i < n; i++)
            if (count == 0 || keys[count - 1] != keys[i]) keys[count++] = keys[i];
        int size = 1;
        while (size < count) size *= 2;
        long[] tree = new long[2 * size], best = new long[n];
        long answer = 0;
        for (int i = 0; i < n; i++) {
            int j = i - G - 1;
            if (j >= 0) {
                int node = bound(keys, count, d[j]) + size;
                for (; node > 0 && tree[node] < best[j]; node /= 2) tree[node] = best[j];
            }
            int lo = bound(keys, count, d[i] - H) + size;
            int hi = bound(keys, count, d[i] - L + 1) + size;
            long top = 0;
            for (; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) top = Math.max(top, tree[lo++]);
                if ((hi & 1) == 1) top = Math.max(top, tree[--hi]);
            }
            best[i] = top + c[i];  // viz: show
            answer = Math.max(answer, best[i]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong(), H = in.nextLong();
        int G = in.nextInt();
        long[] d = new long[n], c = new long[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextLong();
            c[i] = in.nextLong();
        }
        System.out.println(maxCoins(n, L, H, G, d, c));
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
