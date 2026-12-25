import java.io.*;
import java.util.*;

public class Main {
    static int below(long[] v, long x) {
        int lo = 0, hi = v.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (v[mid] < x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    // cut i runs from starts[i] to ends[i]; shift j is ls[j]..rs[j].
    static int[] worstCuts(int[] starts, int[] ends, int[] ls, int[] rs) {
        int n = starts.length, q = ls.length;
        long big = 10000000L;
        long[] byStart = new long[n], byEnd = new long[n], order = new long[q];
        for (int i = 0; i < n; i++) {
            byStart[i] = starts[i] * big + ends[i];
            byEnd[i] = ends[i] * big + starts[i];
        }
        for (int j = 0; j < q; j++) order[j] = -ls[j] * 100000L + j;
        Arrays.sort(byStart);
        Arrays.sort(byEnd);
        Arrays.sort(order);
        int[] reach = new int[n + 1], early = new int[n + 1], tree = new int[n + 1], answer = new int[q];
        early[n] = (int) big;
        for (int i = 0; i < n; i++) reach[i + 1] = Math.max(reach[i], (int) (byStart[i] % big));
        for (int i = n - 1; i >= 0; i--) early[i] = Math.min(early[i + 1], (int) (byEnd[i] % big));
        int used = n;
        for (long key : order) {
            int j = (int) Math.floorMod(key, 100000L);
            int l = ls[j], r = rs[j];
            while (used > 0 && byStart[used - 1] / big >= l) {
                used--;
                int s = (int) (byStart[used] / big), e = (int) (byStart[used] % big);
                int i = below(byEnd, e * big) + 1;  // viz: add
                for (; i <= n; i += i & -i) tree[i] = Math.max(tree[i], e - s);
            }
            int best = 0;
            for (int i = below(byEnd, (r + 1) * big); i > 0; i -= i & -i) best = Math.max(best, tree[i]);
            int left = Math.min(reach[below(byStart, (l + 1) * big)], r) - l;  // viz: left
            int right = r - Math.max(early[below(byEnd, r * big)], l);
            answer[j] = Math.max(Math.max(best, left), Math.max(right, 0));  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] starts = new int[n], ends = new int[n], ls = new int[q], rs = new int[q];
        for (int i = 0; i < n; i++) {
            starts[i] = in.nextInt();
            ends[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            ls[i] = in.nextInt();
            rs[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : worstCuts(starts, ends, ls, rs)) sb.append(x).append('\n');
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
