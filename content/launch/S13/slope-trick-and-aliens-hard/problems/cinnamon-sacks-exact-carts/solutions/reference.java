import java.io.*;
import java.util.*;

public class Main {
    // The cuts of a cheapest loading with this fee; side = 1: fewest carts, side = -1: most carts.
    static int[] loading(long fee, int side, int n, int least, long[] before) {
        long[] value = new long[n + 1], since = new long[n + 1];  // since: the load from which a start point is the best
        int[] carts = new int[n + 1], back = new int[n + 1], line = new int[n + 1];
        int head = 0, tail = 0;
        for (int end = least; end <= n; end++) {
            int fresh = end - least;
            if (fresh == 0 || fresh >= least) {
                long start = -1;
                while (tail > head) {
                    int old = line[tail - 1];
                    long rise = value[fresh] - value[old], run = 2 * (before[fresh] - before[old]);
                    boolean winsTie = carts[fresh] < carts[old];
                    if (run == 0) start = rise < 0 || (rise == 0 && winsTie) ? -1 : Long.MAX_VALUE;
                    else start = winsTie ? -Math.floorDiv(-rise, run) : Math.floorDiv(rise, run) + 1;
                    if (start > since[tail - 1]) break;
                    tail--;
                    start = -1;
                }
                line[tail] = fresh;
                since[tail++] = start;
            }
            long load = before[end];
            while (head + 1 < tail && since[head + 1] <= load) head++;
            int cut = line[head];
            value[end] = value[cut] - 2 * load * before[cut] + 2 * load * load + fee;
            carts[end] = carts[cut] + side;
            back[end] = cut;
        }
        int pieces = Math.abs(carts[n]);
        int[] cuts = new int[pieces + 1];
        for (int at = n, i = pieces; i >= 0; i--) {
            cuts[i] = at;
            at = back[at];
        }
        return cuts;
    }

    // Return {wear, the k numbers of sacks...}, or {-1} if it is impossible.
    static long[] loadCarts(int n, int k, int least, int[] weight) {
        if ((long) k * least > n) return new long[] {-1};
        long[] before = new long[n + 1];
        for (int i = 0; i < n; i++) before[i + 1] = before[i] + weight[i];
        long lo = -before[n] * before[n] - 1, hi = before[n] * before[n] + 1;
        while (lo < hi) {
            long fee = Math.floorDiv(lo + hi, 2L);  // viz: fee
            if (loading(fee, 1, n, least, before).length - 1 <= k) hi = fee;
            else lo = fee + 1;
        }
        int[] few = loading(lo, 1, n, least, before), many = loading(lo, -1, n, least, before);
        int ahead = k - (few.length - 1), i = 0;
        while (few[i + 1] < many[i + 1 + ahead]) i++;
        long[] answer = new long[k + 1];
        int from = 0;
        for (int c = 1; c <= k; c++) {
            int to = c <= i + ahead ? many[c] : few[c - ahead];
            long load = before[to] - before[from];
            answer[0] += load * load;
            answer[c] = to - from;
            from = to;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), least = in.nextInt();
        int[] weight = new int[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextInt();
        long[] answer = loadCarts(n, k, least, weight);
        StringBuilder out = new StringBuilder();
        out.append(answer[0]).append('\n');
        for (int i = 1; i < answer.length; i++) out.append(answer[i]).append(i + 1 < answer.length ? ' ' : '\n');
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
