import java.io.*;
import java.util.*;

public class Main {
    static final long INF = 1000000000000000000L;

    static long ceilDiv(long x, long y) {
        return x / y + (x % y > 0 ? 1 : 0);
    }

    // Any number of gangs, each costs fee more (all costs doubled). Return the cuts of one best plan.
    static int[] cheapest(long[] total, int n, long fee) {
        long[] best = new long[n + 1], high = new long[n + 1], since = new long[n + 2];
        int[] back = new int[n + 1], hull = new int[n + 2], gangs = new int[n + 1];
        int head = 0, tail = 1;
        for (int v = 1; v <= n; v++) {
            long x = total[v];
            while (head + 1 < tail && since[head + 1] <= x) head++;
            int u = hull[head];
            back[v] = u;
            gangs[v] = gangs[u] + 1;
            best[v] = best[u] + 2 * (x - total[u]) * (x - total[u]) + fee;
            high[v] = best[v] + 2 * x * x;
            long t;
            while (true) {
                u = hull[tail - 1];
                t = ceilDiv(high[v] - high[u], 4 * (x - total[u]));
                if (tail - 1 > head && t <= since[tail - 1]) tail--;
                else break;
            }
            hull[tail] = v;
            since[tail++] = t;
        }
        int[] cuts = new int[gangs[n] + 1];
        for (int v = n, j = gangs[n]; j >= 0; j--) {
            cuts[j] = v;
            v = back[v];
        }
        return cuts;
    }

    // The cuts of one best plan with exactly k gangs.
    static int[] bestPlan(long[] total, int n, int k) {
        long lo = 0, hi = total[n] * total[n] / (k - 1) + 1;
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            if (cheapest(total, n, 2 * mid + 1).length - 1 <= k) hi = mid;
            else lo = mid + 1;
        }
        int[] few = cheapest(total, n, 2 * lo + 1);
        if (few.length - 1 == k) return few;
        int[] many = cheapest(total, n, 2 * lo - 1);
        int extra = many.length - 1 - k, j = 0;
        while (few[j + 1] < many[j + 1 + extra]) j++;
        int[] plan = new int[k + 1];
        for (int i = 0; i <= k; i++) plan[i] = i <= j ? few[i] : many[i + extra];
        return plan;
    }

    // rows[s][v - cut[s - 1]]: least cost of s gangs on the first v trees, for v from cut[s - 1] to cut[s + 1]
    static long[][] nearRows(long[] total, int k, int[] cut) {
        long[][] rows = new long[k + 1][];
        rows[0] = new long[cut[1] + 1];
        Arrays.fill(rows[0], INF);
        rows[0][0] = 0;
        int[] hull = new int[cut[k] + 2];
        long[] high = new long[cut[k] + 2], since = new long[cut[k] + 2];
        for (int s = 1; s <= k; s++) {
            long[] before = rows[s - 1];
            int first = cut[Math.max(s - 2, 0)], lo = cut[s - 1], hi = cut[Math.min(s + 1, k)];
            int head = 0, tail = 0, u = first;
            long[] row = new long[hi - lo + 1];
            for (int v = lo; v <= hi; v++) {
                for (; u < v && u <= cut[s]; u++) {
                    if (before[u - first] >= INF) continue;
                    long y = before[u - first] + total[u] * total[u], t = 0;
                    while (tail > head) {
                        t = ceilDiv(y - high[tail - 1], 2 * (total[u] - total[hull[tail - 1]]));
                        if (tail - 1 > head && t <= since[tail - 1]) tail--;
                        else break;
                    }
                    hull[tail] = u;
                    high[tail] = y;
                    since[tail++] = t;
                }
                while (head + 1 < tail && since[head + 1] <= total[v]) head++;
                row[v - lo] = INF;
                if (head < tail) {
                    long kilos = total[v] - total[hull[head]];
                    row[v - lo] = before[hull[head] - first] + kilos * kilos;
                }
            }
            rows[s] = row;  // viz: row
        }
        return rows;
    }

    // Return the least total for a track after tree 1, 2, ..., n - 1.
    static long[] trackCosts(int n, int k, int[] a) {
        long[] total = new long[n + 1], turned = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
        int[] cut = bestPlan(total, n, k), other = new int[k + 1];
        long[][] front = nearRows(total, k, cut);
        for (int i = 0; i <= n; i++) turned[i] = total[n] - total[n - i];
        for (int s = 0; s <= k; s++) other[s] = n - cut[k - s];
        long[][] back = nearRows(turned, k, other);
        long[] answer = new long[n + 1];
        Arrays.fill(answer, INF);
        for (int s = 1; s < k; s++) {
            for (int v = cut[s - 1]; v <= cut[s + 1]; v++) {
                answer[v] = Math.min(answer[v], front[s][v - cut[s - 1]] + back[k - s][cut[s + 1] - v]);
            }
        }
        return Arrays.copyOfRange(answer, 1, n);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : trackCosts(n, k, a)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
