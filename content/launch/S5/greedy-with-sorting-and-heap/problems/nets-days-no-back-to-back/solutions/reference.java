import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = Long.MIN_VALUE / 4;  // "this choice does not exist"

    // Pick exactly k days, no two next to each other, with the largest total.
    // Regret greedy: take the best day i. Its two neighbours become impossible, so join
    // i with them into one day worth left + right - val[i]. Taking that joined day later
    // means "undo i, take both neighbours instead": one more day, and the right total.
    static long bestPoints(long[] a, int k) {
        int n = a.length;
        long[] val = a.clone();
        int[] left = new int[n], right = new int[n];
        boolean[] alive = new boolean[n];
        for (int i = 0; i < n; i++) {
            left[i] = i - 1;
            right[i] = i + 1;
            alive[i] = true;
        }
        // (value, day), largest value first, then the smaller day
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Long.compare(y[0], x[0]) : Long.compare(x[1], y[1]));
        for (int i = 0; i < n; i++) heap.add(new long[] {a[i], i});
        long total = 0;
        for (int step = 0; step < k; step++) {
            while (!alive[(int) heap.peek()[1]] || heap.peek()[0] != val[(int) heap.peek()[1]]) {
                heap.poll();  // an old entry: that day was joined or removed
            }
            int i = (int) heap.poll()[1];
            total += val[i];  // viz: take
            int l = left[i], r = right[i];
            long lv = l >= 0 ? val[l] : NONE;
            long rv = r < n ? val[r] : NONE;
            long newval = (lv > NONE && rv > NONE) ? lv + rv - val[i] : NONE;  // viz: merge
            val[i] = newval;
            if (l >= 0) {  // remove the left neighbour from the list
                alive[l] = false;
                left[i] = left[l];
                if (left[i] >= 0) right[left[i]] = i;
            }
            if (r < n) {  // remove the right neighbour from the list
                alive[r] = false;
                right[i] = right[r];
                if (right[i] < n) left[right[i]] = i;
            }
            if (newval > NONE) {
                heap.add(new long[] {newval, i});
            } else {
                alive[i] = false;  // at the edge: undoing i cannot add a day, so drop it
                if (left[i] >= 0) right[left[i]] = right[i];
                if (right[i] < n) left[right[i]] = left[i];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long[] a = new long[n];
            for (int j = 0; j < n; j++) a[j] = in.nextLong();
            out.append(bestPoints(a, k)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
