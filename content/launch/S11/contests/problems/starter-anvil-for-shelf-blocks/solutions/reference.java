import java.io.*;
import java.util.*;

public class Main {
    // plans[i] is {l, r}. Return one answer per plan.
    static long[] lightestAnvils(int[] w, int[][] plans) {
        int[] sorted = w.clone();
        Arrays.sort(sorted);
        int size = 0;
        for (int x : sorted) if (size == 0 || sorted[size - 1] != x) sorted[size++] = x;
        int cap = w.length * 18 + 5;
        int[] left = new int[cap], right = new int[cap], cnt = new int[cap];
        long[] tot = new long[cap];
        int[] roots = new int[w.length + 1];
        int used = 1;
        for (int i = 0; i < w.length; i++) {
            int at = Arrays.binarySearch(sorted, 0, size, w[i]);
            int old = roots[i], lo = 0, hi = size - 1;
            roots[i + 1] = used;
            while (true) {
                int self = used++;
                left[self] = left[old];
                right[self] = right[old];
                cnt[self] = cnt[old] + 1;
                tot[self] = tot[old] + w[i];
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (at <= mid) { old = left[self]; left[self] = used; hi = mid; }
                else { old = right[self]; right[self] = used; lo = mid + 1; }
            }
        }
        long[] answers = new long[plans.length];
        for (int q = 0; q < plans.length; q++) {
            int ra = roots[plans[q][0] - 1], rb = roots[plans[q][1]];
            long total = tot[rb] - tot[ra], start = 0, power = 0;
            while (true) {
                int k = 0, high = size;
                while (k < high) {
                    int m = (k + high) / 2;
                    if (sorted[m] <= power) k = m + 1;
                    else high = m;
                }
                long got = 0;
                int c = 0, a = ra, b = rb, lo = 0, hi = size - 1;
                while (k > 0) {
                    if (k >= hi + 1) { got += tot[b] - tot[a]; c += cnt[b] - cnt[a]; break; }
                    int mid = (lo + hi) / 2;
                    if (k <= mid + 1) { a = left[a]; b = left[b]; hi = mid; }
                    else {
                        got += tot[left[b]] - tot[left[a]];
                        c += cnt[left[b]] - cnt[left[a]];
                        a = right[a]; b = right[b]; lo = mid + 1;
                    }
                }  // viz: grow
                if (start + got > power) { power = start + got; continue; }
                if (got == total) break;
                int need = c + 1;
                a = ra; b = rb; lo = 0; hi = size - 1;
                while (lo < hi) {
                    int mid = (lo + hi) / 2, here = cnt[left[b]] - cnt[left[a]];
                    if (need <= here) { a = left[a]; b = left[b]; hi = mid; }
                    else { need -= here; a = right[a]; b = right[b]; lo = mid + 1; }
                }
                start += sorted[lo] - power;
                power = sorted[lo];
            }
            answers[q] = start;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] plans = new int[q][2];
        for (int i = 0; i < q; i++) {
            plans[i][0] = in.nextInt();
            plans[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : lightestAnvils(w, plans)) out.append(x).append('\n');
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
