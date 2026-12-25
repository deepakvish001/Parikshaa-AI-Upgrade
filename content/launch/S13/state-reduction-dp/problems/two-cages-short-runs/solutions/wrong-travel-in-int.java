import java.io.*;
import java.util.*;

public class Main {
    static final long INF = Long.MAX_VALUE / 4;

    static void put(long[] t, int at, long x) {
        at += t.length / 2;
        t[at] = x;
        for (; at > 1; at >>= 1) t[at >> 1] = Math.min(t[at], t[at ^ 1]);
    }

    static long least(long[] t, int lo, int hi) {
        long best = INF;
        lo += t.length / 2;
        hi += t.length / 2;
        for (; lo < hi; lo >>= 1, hi >>= 1) {
            if ((lo & 1) == 1) best = Math.min(best, t[lo++]);
            if ((hi & 1) == 1) best = Math.min(best, t[--hi]);
        }
        return best;
    }

    // how many of the first size numbers of a sorted array are <= x
    static int upTo(int[] a, int size, int x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // from and to are indexed 1..n. Return the smallest total travel.
    static long leastTravel(int n, int limit, int p, int q, int[] from, int[] to) {
        int[] spots = Arrays.copyOfRange(to, 1, n + 1);
        Arrays.sort(spots);
        int size = 0;
        for (int i = 0; i < n; i++) if (i == 0 || spots[i] != spots[i - 1]) spots[size++] = spots[i];
        int[] where = new int[n + 1];
        for (int i = 1; i <= n; i++) where[i] = upTo(spots, size, to[i]) - 1;
        long[] below = new long[2 * size], above = new long[2 * size];
        Arrays.fill(below, INF);
        Arrays.fill(above, INF);
        int[] newest = new int[size];  // the latest run start that left a cage at this level
        long[] road = new long[n + 1], value = new long[n + 1];
        for (int i = 2; i <= n; i++) road[i] = (int) (road[i - 1] + Math.abs(to[i - 1] - from[i]) + Math.abs(from[i] - to[i]));
        long load = Math.abs(from[1] - to[1]);
        long byA = Math.abs(p - from[1]) + load, byB = Math.abs(q - from[1]) + load;
        long answer = n <= limit ? Math.min(byA, byB) + road[n] : INF;
        for (int i = 2; i <= n; i++) {
            int k = i - limit - 1;
            if (k >= 2 && newest[where[k - 1]] == k) {
                put(below, where[k - 1], INF);
                put(above, where[k - 1], INF);
            }
            k = i - 1;
            if (k >= 2) {
                int at = where[k - 1];
                newest[at] = k;  // never worse than an older start at this level
                put(below, at, value[k] - spots[at]);
                put(above, at, value[k] + spots[at]);
            }
            int a = from[i];
            int cut = upTo(spots, size, a);
            long best = Math.min(least(below, 0, cut) + a, least(above, cut, size) - a);
            if (i - 1 <= limit) best = Math.min(best, Math.min(byA + Math.abs(q - a), byB + Math.abs(p - a)));
            value[i] = best + road[i - 1] + Math.abs(a - to[i]) - road[i];  // viz: change
            if (n - i + 1 <= limit) answer = Math.min(answer, value[i] + road[n]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt(), p = in.nextInt(), q = in.nextInt();
        int[] from = new int[n + 1], to = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        System.out.println(leastTravel(n, limit, p, q, from, to));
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
