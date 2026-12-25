import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total number of stretches with sum t that lie inside one of k blocks.
    static long fewestInquiries(int n, int k, long t, int[] a) {
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
        long[] keys = java.util.Arrays.stream(total).sorted().distinct().toArray();
        int spare = keys.length;
        int[] own = new int[n + 1], down = new int[n + 1], up = new int[n + 1], have = new int[spare + 1];
        for (int i = 0; i <= n; i++) {
            own[i] = java.util.Arrays.binarySearch(keys, total[i]);
            down[i] = java.util.Arrays.binarySearch(keys, total[i] - t);
            up[i] = java.util.Arrays.binarySearch(keys, total[i] + t);
            if (down[i] < 0) down[i] = spare;
            if (up[i] < 0) up[i] = spare;
        }
        int left = 0, right = 0;
        long cost = 0;
        long inf = 1L << 60;
        long[] best = new long[n + 1];
        java.util.Arrays.fill(best, inf);
        best[0] = 0;
        int[][] todo = new int[200][];
        for (int m = 1; m <= k; m++) {
            long[] nxt = new long[n + 1];
            java.util.Arrays.fill(nxt, inf);
            int size = 0;
            todo[size++] = new int[] {m, n, m - 1, n - 1};
            while (size > 0) {
                int[] job = todo[--size];
                int lo = job[0], hi = job[1], from = job[2], to = job[3];
                int mid = (lo + hi) / 2;
                int last = Math.min(to, mid - 1);
                while (left > from) { left--; cost += have[up[left]]; have[own[left]]++; }
                while (right < mid + 1) { cost += have[down[right]]; have[own[right]]++; right++; }
                while (right > mid + 1) { right--; have[own[right]]--; cost -= have[down[right]]; }
                while (left < from) { have[own[left]]--; cost -= have[up[left]]; left++; }
                long value = inf;
                int cut = from;
                for (int i = from; i <= last; i++) {
                    long here = best[i] + cost;
                    if (here < value) { value = here; cut = i; }  // viz: take
                    have[own[left]]--;
                    cost -= have[up[left]];
                    left++;
                }
                nxt[mid] = value;
                if (lo < mid) todo[size++] = new int[] {lo, mid - 1, from, cut};
                if (mid < hi) todo[size++] = new int[] {mid + 1, hi, cut, to};
            }
            best = nxt;
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long t = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(fewestInquiries(n, k, t, a));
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
