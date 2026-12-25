import java.io.*;
import java.util.*;

public class Main {
    static int[] left, right, count, values;
    static long[] total;

    static long smallest(int u, int w, int c, int size) {
        int lo = 0, hi = size - 1;
        long got = 0;
        while (lo < hi) {
            int here = count[left[w]] - count[left[u]];
            int mid = (lo + hi) / 2;
            if (c <= here) {
                u = left[u]; w = left[w]; hi = mid;
            } else {
                c -= here;
                got += total[left[w]] - total[left[u]];
                u = right[u]; w = right[w]; lo = mid + 1;
            }
        }
        return got + (long) c * values[lo];
    }

    // l[i], r[i] are 1-based. Return one answer per question.
    static long[] fewestTurns(int k, int[] a, int[] l, int[] r) {
        int n = a.length;
        int[] gap = new int[n];
        for (int i = 1; i < n; i++) gap[i] = (a[i] - a[i - 1] + k) % k;
        values = gap.clone();
        Arrays.sort(values);
        int size = 0;
        for (int i = 0; i < n; i++)
            if (size == 0 || values[size - 1] != values[i]) values[size++] = values[i];
        int cap = n * 19 + 1, used = 1;
        left = new int[cap]; right = new int[cap]; count = new int[cap]; total = new long[cap];
        int[] roots = new int[n + 1];
        long[] whole = new long[n + 1];
        for (int i = 0; i < n; i++) {
            int v = gap[i], pos = Arrays.binarySearch(values, 0, size, v);
            int old = roots[i], lo = 0, hi = size - 1;
            roots[i + 1] = used;
            while (true) {
                int node = used++;
                left[node] = left[old]; right[node] = right[old];
                count[node] = count[old] + 1; total[node] = total[old] + v;
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (pos <= mid) { old = left[old]; left[node] = used; hi = mid; }
                else { old = right[old]; right[node] = used; lo = mid + 1; }
            }
            whole[i + 1] = whole[i] + v;
        }
        long[] answers = new long[l.length];
        for (int j = 0; j < l.length; j++) {
            long x = a[l[j] - 1] % k, y = (k - a[r[j] - 1]) % k;
            if (x > y) { long t = x; x = y; y = t; }
            int inner = r[j] - l[j];
            long everything = whole[r[j]] - whole[l[j]] + x + y;  // viz: sum
            long want = inner + 2 - everything / k;
            long[] extra = {0, x, x + y};
            long best = Long.MAX_VALUE;
            for (int taken = 0; taken <= 2; taken++) {
                long rest = want - taken;
                if (rest < 0 || rest > inner) continue;
                long value = extra[taken] + (rest > 0 ? smallest(roots[l[j]], roots[r[j]], (int) rest, size) : 0);
                if (value < best)
                    best = value;  // viz: pick
            }
            answers[j] = best;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] l = new int[q], r = new int[q];
        for (int i = 0; i < q; i++) { l[i] = in.nextInt(); r[i] = in.nextInt(); }
        StringBuilder out = new StringBuilder();
        for (long answer : fewestTurns(k, a, l, r)) out.append(answer).append('\n');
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
