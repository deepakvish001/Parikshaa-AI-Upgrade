import java.io.*;
import java.util.*;

public class Main {
    static int lowerBound(long[] a, int size, long x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static long risingStretches(long start, long floor, int[] delta) {
        int n = delta.length;
        long gap = start - floor;
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + delta[i];
        long[] values = pre.clone();
        Arrays.sort(values);
        int m = 0;
        for (int i = 0; i <= n; i++)
            if (m == 0 || values[m - 1] != values[i]) values[m++] = values[i];
        long[] lowValues = new long[n + 1];
        int[] lowAt = new int[n + 1], key = new int[n + 1], last = new int[n + 1];
        int[] head = new int[n + 1], next = new int[n + 1];
        Arrays.fill(head, 0);
        int size = 0;
        long total = 0;
        for (int r = 1; r <= n; r++) {
            while (size > 0 && lowValues[size - 1] >= pre[r - 1]) size--;
            lowValues[size] = pre[r - 1];
            lowAt[size++] = r - 1;
            int k = lowerBound(lowValues, size, pre[r] - gap);
            last[r] = k > 0 ? lowAt[k - 1] + 1 : 0;  // viz: end
            total += last[r];
            key[r] = lowerBound(values, m, pre[r]);
            if (last[r] > 0) {
                next[r] = head[last[r]];
                head[last[r]] = r;
            }
        }
        int[] tree = new int[m + 1];
        for (int t = 1; t <= n; t++) {
            for (int i = lowerBound(values, m, pre[t - 1]) + 1; i <= m; i += i & -i) tree[i]++;
            for (int i = key[t]; i > 0; i &= i - 1) total += tree[i];
            for (int q = head[t]; q > 0; q = next[q])
                for (int i = key[q]; i > 0; i &= i - 1) total -= tree[i];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long start = in.nextLong(), bottom = in.nextLong();
        int[] delta = new int[n];
        for (int i = 0; i < n; i++) delta[i] = in.nextInt();
        System.out.println(risingStretches(start, bottom, delta));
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
