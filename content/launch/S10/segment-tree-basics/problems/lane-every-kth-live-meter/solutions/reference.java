import java.io.*;
import java.util.*;

public class Main {
    static int k, size;
    static int[] cnt;
    static long[][] sums;

    static void pull(int node) {
        int left = 2 * node, shift = cnt[left] % k;
        cnt[node] = cnt[left] + cnt[left + 1];
        for (int j = 0; j < k; j++) {
            int t = (j + shift) % k;
            sums[node][t] = sums[left][t] + sums[left + 1][j];
        }
    }

    // events[j] = {1, i, 0} switch meter i, {2, i, x} new reading, {3, l, r} walk.
    static List<Long> inspectionTotals(int step, int[] reading, int[][] events) {
        k = step;
        int n = reading.length;
        size = 1;
        while (size < n) size *= 2;
        cnt = new int[2 * size];
        sums = new long[2 * size][k];
        int[] value = reading.clone();
        boolean[] cut = new boolean[n];
        for (int i = 0; i < n; i++) {
            cnt[size + i] = 1;
            sums[size + i][0] = value[i];
        }
        for (int node = size - 1; node > 0; node--) pull(node);
        List<Long> answers = new ArrayList<>();
        int[] first = new int[64], last = new int[64];
        for (int[] e : events) {
            if (e[0] != 3) {
                int i = e[1] - 1;
                if (e[0] == 1) cut[i] = !cut[i];
                else value[i] = e[2];
                cnt[size + i] = cut[i] ? 0 : 1;
                sums[size + i][0] = cut[i] ? 0 : value[i];
                for (int node = (size + i) / 2; node > 0; node /= 2) pull(node);
                continue;
            }
            int f = 0, g = 0;
            for (int lo = e[1] - 1 + size, hi = e[2] + size; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) first[f++] = lo++;
                if ((hi & 1) == 1) last[g++] = --hi;
            }
            while (g > 0) first[f++] = last[--g];
            int before = 0;
            long total = 0;
            for (int x = 0; x < f; x++) {
                int node = first[x];
                total += sums[node][(k - 1 - before % k + k) % k];  // viz: take
                before += cnt[node];
            }
            answers.add(total);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), step = in.nextInt();
        int[] reading = new int[n];
        for (int i = 0; i < n; i++) reading[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : inspectionTotals(step, reading, events)) out.append(x).append('\n');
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
