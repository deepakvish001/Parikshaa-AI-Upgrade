import java.io.*;
import java.util.*;

public class Main {
    // tunnels[d - 1] = {u, v} of day d, trips[j] = {l, r, k}. Return the answers.
    static int[] firstDays(int n, int[][] tunnels, int[][] trips) {
        int m = tunnels.length, never = m + 1;
        int[] up = new int[n + 1], when = new int[n + 1], many = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            when[i] = never;
            many[i] = 1;
        }
        for (int day = 1; day <= m; day++) {
            int u = tunnels[day - 1][0], v = tunnels[day - 1][1];
            while (up[u] != u) u = up[u];
            while (up[v] != v) v = up[v];
            if (u == v) continue;
            if (many[u] > many[v]) {
                int t = u;
                u = v;
                v = t;
            }
            up[u] = v;
            many[v] += many[u];
            when[u] = day;
        }
        int[] joined = new int[n];
        for (int i = 1; i < n; i++) {
            int a = i, b = i + 1, day = 0;
            while (a != b) {
                if (when[a] > when[b]) {
                    int t = a;
                    a = b;
                    b = t;
                }
                day = when[a];
                if (day == never) break;
                a = up[a];
            }
            joined[i] = day;  // viz: pair
        }
        // version i of the tree counts the days joined[1..i]
        int pool = n * 18 + 1, used = 1;
        int[] lc = new int[pool], rc = new int[pool], cnt = new int[pool], root = new int[n];
        for (int i = 1; i < n; i++) {
            int day = joined[i], old = root[i - 1], lo = 1, hi = never;
            root[i] = used;
            while (lo < hi) {
                int node = used++, mid = (lo + hi) / 2;
                cnt[node] = cnt[old] + 1;
                if (day <= mid) {
                    lc[node] = used;
                    rc[node] = rc[old];
                    old = lc[old];
                    hi = mid;
                } else {
                    lc[node] = lc[old];
                    rc[node] = used;
                    old = rc[old];
                    lo = mid + 1;
                }
            }
            cnt[used++] = cnt[old] + 1;
        }
        int[] answer = new int[trips.length];
        for (int j = 0; j < trips.length; j++) {
            int l = trips[j][0], r = trips[j][1], need = r - l - trips[j][2];
            if (need <= 0) continue;
            int a = root[l - 1], b = root[r - 1], lo = 1, hi = never;
            while (lo < hi) {
                int mid = (lo + hi) / 2, here = cnt[lc[b]] - cnt[lc[a]];
                if (need <= here) {
                    a = lc[a];
                    b = lc[b];
                    hi = mid;
                } else {
                    need -= here;
                    a = rc[a];
                    b = rc[b];
                    lo = mid + 1;
                }
            }
            answer[j] = lo < never ? lo : -1;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] tunnels = new int[m][2], trips = new int[q][3];
        for (int[] t : tunnels) for (int i = 0; i < 2; i++) t[i] = in.nextInt();
        for (int[] t : trips) for (int i = 0; i < 3; i++) t[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int a : firstDays(n, tunnels, trips)) out.append(a).append('\n');
        System.out.print(out);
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
