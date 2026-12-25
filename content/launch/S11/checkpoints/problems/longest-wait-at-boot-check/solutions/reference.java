import java.io.*;
import java.util.*;

public class Main {
    // t[i] and k[i] describe change i. Return the q answers.
    static long[] longestWaits(int q, long[] t, long[] k) {
        long[] sorted = t.clone();
        Arrays.sort(sorted);
        int used = 0;
        for (int i = 0; i < q; i++) {
            if (used == 0 || sorted[used - 1] != sorted[i]) sorted[used++] = sorted[i];
        }
        int half = 1;
        while (half < used) half *= 2;
        long[] gap = new long[half];
        long[] arrivals = new long[half];
        long[] sum = new long[2 * half];
        long[] pre = new long[2 * half];
        long[] suf = new long[2 * half];
        long[] best = new long[2 * half];
        long last = 0;
        for (int i = 0; i < used; i++) {
            gap[i] = sorted[i] - last - 1;
            last = sorted[i];
            sum[half + i] = -1 - gap[i];
        }
        for (int v = half - 1; v > 0; v--) sum[v] = sum[2 * v] + sum[2 * v + 1];
        long[] answers = new long[q];
        for (int step = 0; step < q; step++) {
            int i = Arrays.binarySearch(sorted, 0, used, t[step]);
            arrivals[i] += k[step];
            long own = arrivals[i] - 1;
            int leaf = half + i;
            sum[leaf] = own - gap[i];
            pre[leaf] = Math.max(0, own - gap[i]);
            suf[leaf] = best[leaf] = Math.max(0, own);
            for (int v = leaf / 2; v > 0; v /= 2) {
                int a = 2 * v, b = a + 1;
                sum[v] = sum[a] + sum[b];
                pre[v] = Math.max(pre[a], sum[a] + pre[b]);
                suf[v] = Math.max(suf[b], sum[b] + suf[a]);
                best[v] = Math.max(Math.max(best[a], best[b]), suf[a] + pre[b]);
            }
            answers[step] = best[1];  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long[] t = new long[q];
        long[] k = new long[q];
        for (int i = 0; i < q; i++) {
            t[i] = in.nextLong();
            k[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long x : longestWaits(q, t, k)) out.append(x).append('\n');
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
