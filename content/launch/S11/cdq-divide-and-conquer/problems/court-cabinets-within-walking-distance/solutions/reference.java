import java.io.*;
import java.util.*;

public class Main {
    // e[i] = {kind, x, y, d}; return the answers to the kind 2 events in order
    static int[] filesNearby(int[][] e) {
        int n = e.length, inserted = 0, asked = 0;
        int[] vals = new int[n];
        for (int[] ev : e)
            if (ev[0] == 1) vals[inserted++] = ev[1] - ev[2];
            else asked++;
        java.util.Arrays.sort(vals, 0, inserted);
        int top = 0;
        for (int i = 0; i < inserted; i++)
            if (i == 0 || vals[i] != vals[i - 1]) vals[top++] = vals[i];
        int m = inserted + 2 * asked, at = 0, who = 0;
        int[] key = new int[m], lo = new int[m], hi = new int[m], owner = new int[m], sign = new int[m];
        for (int[] ev : e) {
            int u = ev[1] + ev[2], v = ev[1] - ev[2], d = ev[3];
            if (ev[0] == 1) {
                key[at] = 2 * u;
                lo[at++] = upTo(vals, top, v);
            } else {
                int a = upTo(vals, top, v - d - 1), b = upTo(vals, top, v + d);
                for (int side = -1; side <= 1; side += 2) {
                    key[at] = 2 * (side < 0 ? u - d - 1 : u + d) + 1;
                    lo[at] = a;
                    hi[at] = b;
                    owner[at] = who;
                    sign[at++] = side;
                }
                who++;
            }
        }
        int[] res = new int[asked], tree = new int[top + 1], order = new int[m], merged = new int[m], used = new int[m];
        for (int i = 0; i < m; i++) order[i] = i;
        for (int width = 1; width < m; width *= 2) {
            for (int start = 0; start + width < m; start += 2 * width) {
                int mid = start + width, end = Math.min(start + 2 * width, m);
                int i = start, out = start, usedCount = 0;
                for (int q = mid; q < end; q++) {
                    int j = order[q];
                    while (i < mid && key[order[i]] < key[j]) {
                        int t = order[i++];
                        merged[out++] = t;
                        if ((key[t] & 1) != 0) continue;
                        used[usedCount++] = lo[t];
                        for (int k = lo[t]; k <= top; k += k & -k) tree[k]++;
                    }
                    merged[out++] = j;
                    if ((key[j] & 1) == 0) continue;
                    int s = 0;
                    for (int k = hi[j]; k > 0; k &= k - 1) s += tree[k];
                    for (int k = lo[j]; k > 0; k &= k - 1) s -= tree[k];
                    res[owner[j]] += sign[j] * s;  // viz: ask
                }
                for (int c = 0; c < usedCount; c++)
                    for (int k = used[c]; k <= top && tree[k] != 0; k += k & -k) tree[k] = 0;
                while (i < mid) merged[out++] = order[i++];
                System.arraycopy(merged, start, order, start, end - start);
            }
        }
        return res;
    }

    static int upTo(int[] vals, int top, int v) {
        int lo = 0, hi = top;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (vals[mid] <= v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] e = new int[q][4];
        for (int i = 0; i < q; i++) {
            for (int k = 0; k < 3; k++) e[i][k] = in.nextInt();
            if (e[i][0] == 2) e[i][3] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : filesNearby(e)) sb.append(v).append('\n');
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
