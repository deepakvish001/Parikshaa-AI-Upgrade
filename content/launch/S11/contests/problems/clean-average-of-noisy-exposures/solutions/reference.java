import java.io.*;
import java.util.*;

public class Main {
    static int[] left = new int[2000000], right = new int[2000000], cnt = new int[2000000];
    static long[] sum = new long[2000000];
    static int used = 0, size;
    static int outCount;
    static long outSum;

    static int add(int old, int lo, int hi, int pos, int value) {
        int id = ++used;
        left[id] = left[old];
        right[id] = right[old];
        cnt[id] = cnt[old] + 1;
        sum[id] = sum[old] + value;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pos <= mid) left[id] = add(left[old], lo, mid, pos, value);
            else right[id] = add(right[old], mid + 1, hi, pos, value);
        }
        return id;
    }

    static int kth(int a, int b, int k) {
        int lo = 0, hi = size - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int here = cnt[left[b]] - cnt[left[a]];
            if (k < here) {
                a = left[a];
                b = left[b];
                hi = mid;
            } else {
                k -= here;
                a = right[a];
                b = right[b];
                lo = mid + 1;
            }
        }
        return lo;
    }

    static void below(int a, int b, int x) {
        outCount = 0;
        outSum = 0;
        if (x >= size) {
            outCount = cnt[b] - cnt[a];
            outSum = sum[b] - sum[a];
            return;
        }
        int lo = 0, hi = size - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (x <= mid) {
                a = left[a];
                b = left[b];
                hi = mid;
            } else {
                outCount += cnt[left[b]] - cnt[left[a]];
                outSum += sum[left[b]] - sum[left[a]];
                a = right[a];
                b = right[b];
                lo = mid + 1;
            }
        }
    }

    static int lower(int[] vals, long x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (vals[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // request i is l[i], r[i], k[i], 1-based. Return answer[i] = {count, sum}.
    static long[][] clippedTotals(int n, int[] a, int[] l, int[] r, int[] k) {
        int[] sorted = a.clone();
        Arrays.sort(sorted);
        int[] vals = new int[n];
        size = 0;
        for (int v : sorted) if (size == 0 || vals[size - 1] != v) vals[size++] = v;
        int[] root = new int[n + 1];
        for (int i = 0; i < n; i++) root[i + 1] = add(root[i], 0, size - 1, lower(vals, a[i]), a[i]);
        long[][] answers = new long[l.length][2];
        for (int t = 0; t < l.length; t++) {
            int before = root[l[t] - 1], upto = root[r[t]];
            int h = (r[t] - l[t] + 2) / 2;
            long m = vals[kth(before, upto, h - 1)];
            int low = 0, high = h - 1;
            while (low < high) {
                int mid = (low + high) / 2;  // viz: find
                if (m - vals[kth(before, upto, mid)] <= vals[kth(before, upto, mid + h - 1)] - m) high = mid;
                else low = mid + 1;
            }
            long d = vals[kth(before, upto, low + h - 1)] - m;
            if (low > 0) d = Math.min(d, m - vals[kth(before, upto, low - 1)]);
            long reach = k[t] * d;
            below(before, upto, lower(vals, m - reach));
            int count = outCount;
            long total = outSum;
            below(before, upto, lower(vals, m + reach + 1));
            answers[t][0] = outCount - count;
            answers[t][1] = outSum - total;  // viz: done
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] l = new int[q], r = new int[q], k = new int[q];
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            k[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] answer : clippedTotals(n, a, l, r, k)) out.append(answer[0]).append(' ').append(answer[1]).append('\n');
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
