import java.io.*;
import java.util.*;

public class Main {
    static int common2(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
    // s: the recording; ks: the rhythms. Return one count for each.
    static long[] rhythmCounts(String s, int[] ks) {
        int n = s.length(), cap = 2 * n + 2, size = 1, last = 0;
        int[][] nxt = new int[cap][26];
        int[] link = new int[cap], length = new int[cap], place = new int[cap], common = new int[cap], times = new int[cap];
        Arrays.fill(place, -1);
        link[0] = -1;
        for (int i = 0; i < n; i++) {
            int c = s.charAt(i) - 'a', cur = size++, p = last;
            length[cur] = length[last] + 1;
            place[cur] = i;
            times[cur] = 1;
            while (p >= 0 && nxt[p][c] == 0) {
                nxt[p][c] = cur;
                p = link[p];
            }
            if (p >= 0) {
                int x = nxt[p][c];
                if (length[x] == length[p] + 1) {
                    link[cur] = x;
                } else {
                    int y = size++;
                    length[y] = length[p] + 1;
                    nxt[y] = nxt[x].clone();
                    link[y] = link[x];
                    while (p >= 0 && nxt[p][c] == x) {
                        nxt[p][c] = y;
                        p = link[p];
                    }
                    link[x] = y;
                    link[cur] = y;
                }
            }
            last = cur;
        }
        int[] start = new int[n + 2], order = new int[size];
        for (int v = 0; v < size; v++) start[length[v]]++;
        for (int i = 1; i <= n; i++) start[i] += start[i - 1];
        for (int v = 0; v < size; v++) order[--start[length[v]]] = v;
        long[] total = new long[n + 1], memo = new long[n + 1], out = new long[ks.length];
        Arrays.fill(memo, -1);
        for (int at = size - 1; at > 0; at--) {
            int v = order[at], up = link[v];
            if (times[v] > 1) total[common[v]] += length[v] - length[up];  // viz: state
            if (up > 0) {
                if (place[up] < 0) {
                    place[up] = place[v];
                    common[up] = common[v];
                } else {
                    common[up] = common2(common2(common[up], common[v]), Math.abs(place[up] - place[v]));
                }
                times[up] += times[v];
            }
        }
        for (int j = 0; j < ks.length; j++) {
            int k = ks[j];
            if (k > n) continue;
            if (memo[k] < 0) {
                memo[k] = 0;
                for (int m = k; m <= n; m += k) memo[k] += total[m];
            }
            out[j] = memo[k];
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int q = in.nextInt();
        int[] ks = new int[q];
        for (int i = 0; i < q; i++) ks[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : rhythmCounts(s, ks)) sb.append(x).append('\n');
        System.out.print(sb);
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
