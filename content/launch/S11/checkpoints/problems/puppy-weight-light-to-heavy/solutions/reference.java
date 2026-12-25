import java.io.*;
import java.util.*;

public class Main {
    static long[] live, past, lazy;

    static void apply(int k, long t) {
        past[k] += t * live[k];
        lazy[k] += t;
    }

    static void down(int k) {
        apply(2 * k, lazy[k]);
        apply(2 * k + 1, lazy[k]);
        lazy[k] = 0;
    }

    static void change(int k, int lo, int hi, int pos, int value) {
        if (lo == hi) {
            live[k] = value;
            return;
        }
        down(k);
        int mid = (lo + hi) / 2;
        if (pos <= mid) change(2 * k, lo, mid, pos, value);
        else change(2 * k + 1, mid + 1, hi, pos, value);
        live[k] = live[2 * k] + live[2 * k + 1];
        past[k] = past[2 * k] + past[2 * k + 1];
    }

    static void tick(int k, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(k, 1);
            return;
        }
        int mid = (lo + hi) / 2;
        tick(2 * k, lo, mid, l, r);
        tick(2 * k + 1, mid + 1, hi, l, r);
        past[k] = past[2 * k] + past[2 * k + 1] + lazy[k] * live[k];
    }

    static long total(int k, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return past[k];
        down(k);
        int mid = (lo + hi) / 2;
        return total(2 * k, lo, mid, l, r) + total(2 * k + 1, mid + 1, hi, l, r);
    }

    static long[] countRecoveries(int[] w, int[][] queries) {
        int n = w.length, q = queries.length;
        live = new long[4 * n];
        past = new long[4 * n];
        lazy = new long[4 * n];
        int[] head = new int[n], next = new int[q];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < q; i++) {
            next[i] = head[queries[i][1] - 1];
            head[queries[i][1] - 1] = i;
        }
        long[] answer = new long[q];
        int[] low = new int[n], high = new int[n];
        int lows = 0, highs = 0;
        for (int j = 0; j < n; j++) {
            while (lows > 0 && w[low[lows - 1]] > w[j]) change(1, 0, n - 1, low[--lows], 0);
            low[lows++] = j;
            change(1, 0, n - 1, j, 1);
            while (highs > 0 && w[high[highs - 1]] <= w[j]) highs--;
            int start = highs == 0 ? 0 : high[highs - 1] + 1;
            high[highs++] = j;
            tick(1, 0, n - 1, start, j);  // viz: day
            for (int i = head[j]; i >= 0; i = next[i]) answer[i] = total(1, 0, n - 1, queries[i][0] - 1, j);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long value : countRecoveries(w, queries)) out.append(value).append('\n');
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
