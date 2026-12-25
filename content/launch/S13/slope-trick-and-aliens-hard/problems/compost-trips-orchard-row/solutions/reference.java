import java.io.*;
import java.util.*;

public class Main {
    static long[] gains;
    static int found = 0;

    // What the total gain loses each time one segment is given up, at height h.
    static void levelLosses(int n, int[] a, int[] w, int h) {
        long[] run = new long[n];
        int m = 0;
        for (int i = 0; i < n; i++) {
            long v = a[i] >= h ? w[i] : -w[i];
            if (m > 0 && (run[m - 1] > 0) == (v > 0)) run[m - 1] += v;
            else if (m > 0 || v > 0) run[m++] = v;
        }
        if (run[m - 1] < 0) m--;
        int[] before = new int[m], after = new int[m];
        boolean[] alive = new boolean[m];
        PriorityQueue<Long> heap = new PriorityQueue<>(2 * m);
        for (int i = 0; i < m; i++) {
            before[i] = i - 1;
            after[i] = i + 1;
            alive[i] = true;
            heap.add(Math.abs(run[i]) * m + i);
        }
        int left = (m + 1) / 2;
        while (left > 0) {
            long code = heap.poll();
            long size = code / m;
            int i = (int) (code % m);
            if (!alive[i] || Math.abs(run[i]) != size) continue;
            gains[found++] = size;
            left--;
            int x = before[i], y = after[i];
            if (x < 0 || y >= m) {
                // an end run: it goes away together with the gap next to it
                alive[i] = false;
                if (y < m) {
                    alive[y] = false;
                    before[after[y]] = -1;
                } else if (x >= 0) {
                    alive[x] = false;
                    after[before[x]] = m;
                }
                continue;
            }
            run[i] += run[x] + run[y];
            alive[x] = false;
            alive[y] = false;
            before[i] = before[x];
            after[i] = after[y];
            if (before[i] >= 0) after[before[i]] = i;
            if (after[i] < m) before[after[i]] = i;
            heap.add(Math.abs(run[i]) * m + i);
        }
    }

    // Return the least loss for every number in trips.
    static long[] leastLosses(int n, int[] a, int[] w, int[] trips) {
        int top = 0;
        long total = 0;
        for (int i = 0; i < n; i++) {
            top = Math.max(top, a[i]);
            total += (long) a[i] * w[i];
        }
        gains = new long[(n + 1) / 2 * top];
        for (int h = 1; h <= top; h++) {
            levelLosses(n, a, w, h);  // viz: level
        }
        Arrays.sort(gains, 0, found);
        long[] loss = new long[found + 1];
        loss[0] = total;
        for (int i = 0; i < found; i++) loss[i + 1] = loss[i] - gains[found - 1 - i];
        long[] answer = new long[trips.length];
        for (int j = 0; j < trips.length; j++) answer[j] = loss[Math.min(trips[j], found)];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], w = new int[n], trips = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int j = 0; j < q; j++) trips[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : leastLosses(n, a, w, trips)) out.append(x).append('\n');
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
