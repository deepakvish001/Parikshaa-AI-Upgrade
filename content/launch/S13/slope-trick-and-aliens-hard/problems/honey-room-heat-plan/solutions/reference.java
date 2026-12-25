import java.io.*;
import java.util.*;

public class Main {
    // Takes `much` slope from the outer end of the function; returns the place of the last cut.
    static int cut(PriorityQueue<Long> heap, int[] amount, int much, int place) {
        while (much > 0) {
            long code = heap.peek();
            int i = (int) (code & 65535), part = Math.min(much, amount[i]);
            if (part > 0) {
                amount[i] -= part;
                much -= part;
                place = (int) (code >> 16);
            }
            if (amount[i] == 0) heap.poll();
        }
        return place;
    }

    // Return the n temperatures with the smallest total loss.
    static int[] heatPlan(int n, int[] best, int[] weight, int[] change) {
        int[] amount = new int[n], least = new int[n], most = new int[n], plan = new int[n];
        // the same bend points, coldest first and hottest first
        PriorityQueue<Long> cold = new PriorityQueue<>(), hot = new PriorityQueue<>();
        int left = 0, right = 0;  // slopes at the far left and the far right
        for (int i = 0; i < n; i++) {
            amount[i] = 2 * weight[i];
            cold.add(best[i] * 65536L + i);
            hot.add(-best[i] * 65536L + i);
            int limit = i + 1 < n ? change[i] : 0;
            left -= weight[i];
            right += weight[i];
            least[i] = cut(cold, amount, -limit - left, 1);
            most[i] = -cut(hot, amount, right - limit, -1000000);  // viz: batch
            left = Math.max(left, -limit);
            right = Math.min(right, limit);
        }
        int x = least[n - 1];
        for (int i = n - 1; i >= 0; i--) {
            x = Math.min(Math.max(x, least[i]), most[i]);
            plan[i] = x;
        }
        return plan;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] best = new int[n], weight = new int[n], change = new int[n - 1];
        for (int i = 0; i < n; i++) best[i] = in.nextInt();
        for (int i = 0; i < n; i++) weight[i] = in.nextInt();
        for (int i = 0; i + 1 < n; i++) change[i] = in.nextInt();
        int[] plan = heatPlan(n, best, weight, change);
        long loss = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            loss += (long) Math.abs(plan[i] - best[i]) * weight[i];
            if (i + 1 < n) loss += (long) Math.abs(plan[i + 1] - plan[i]) * change[i];
            out.append(plan[i]).append(i + 1 < n ? " " : "\n");
        }
        System.out.println(loss);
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
