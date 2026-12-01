import java.io.*;
import java.util.*;

public class Main {
    // Sort pos[lo, hi) by right end rs[...]. For every mural p in the left half, add to cnt[p]
    // how many murals of the right half (later in the l-order) have a right end <= rs[p].
    static void mergeCount(long[] rs, int[] pos, int[] tmp, int[] cnt, int lo, int hi) {
        if (hi - lo <= 1) return;
        int mid = (lo + hi) / 2;
        mergeCount(rs, pos, tmp, cnt, lo, mid);
        mergeCount(rs, pos, tmp, cnt, mid, hi);
        int i = lo, j = mid, k = lo;
        while (i < mid) {
            if (j < hi && rs[pos[j]] <= rs[pos[i]]) {
                tmp[k] = pos[j];
                j++;
            } else {
                int p = pos[i];
                int smaller = j - mid;
                cnt[p] += smaller;  // viz: take-left
                tmp[k] = p;
                i++;
            }
            k++;
        }
        while (j < hi) tmp[k++] = pos[j++];
        for (int q = lo; q < hi; q++) pos[q] = tmp[q];
    }

    static int[] countInside(long[] l, long[] r) {
        int n = l.length;
        // Sort by left end; on the same left end, the longer mural (bigger r) first.
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> {
            if (l[a] != l[b]) return Long.compare(l[a], l[b]);
            return Long.compare(r[b], r[a]);
        });
        long[] rs = new long[n];
        for (int p = 0; p < n; p++) rs[p] = r[order[p]];
        int[] pos = new int[n], tmp = new int[n], cnt = new int[n];
        for (int p = 0; p < n; p++) pos[p] = p;
        mergeCount(rs, pos, tmp, cnt, 0, n);
        int[] ans = new int[n];
        for (int p = 0; p < n; p++) ans[order[p]] = cnt[p];
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] l = new long[n], r = new long[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        int[] ans = countInside(l, r);
        StringBuilder out = new StringBuilder();
        for (int x : ans) out.append(x).append('\n');
        System.out.print(out);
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
