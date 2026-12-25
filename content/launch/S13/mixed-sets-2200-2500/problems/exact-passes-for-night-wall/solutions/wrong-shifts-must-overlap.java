import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = Long.MIN_VALUE;

    // the least cost * 2^15 + number of sentries, or NONE when some hour stays empty
    static long cheapest(int hours, int[][] shifts, long fee) {
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        heap.add(new long[] {0, 0});
        long taken = 0;
        for (int[] s : shifts) {
            long price = s[2] + fee;
            if (price < 0) {
                taken += price * 32768 + 1;
                price = 0;
            } else {
                price = price * 32768 + 1;
            }
            while (!heap.isEmpty() && heap.peek()[1] < (s[0] == 1 ? 0 : s[0])) heap.poll();
            if (heap.isEmpty()) return NONE;
            long[] best = heap.peek();
            if (s[1] > best[1]) heap.add(new long[] {best[0] + price, s[1]});
        }
        while (!heap.isEmpty() && heap.peek()[1] < hours) heap.poll();
        return heap.isEmpty() ? NONE : heap.peek()[0] + taken;
    }

    // shifts[i] = {from, to, pay}. Return the least pay with exactly k sentries, or -1.
    static long leastPay(int hours, int k, int[][] shifts) {
        Arrays.sort(shifts, (x, y) -> Integer.compare(x[0], y[0]));
        long top = 0;
        for (int[] s : shifts) top = Math.max(top, s[2]);
        long low = -top - 1, high = shifts.length * top + 1;
        long total = cheapest(hours, shifts, high);
        if (total == NONE || (total & 32767) > k) return -1;
        while (low < high) {
            long fee = low + (high - low) / 2;
            total = cheapest(hours, shifts, fee);  // viz: fee
            if ((total & 32767) <= k) high = fee;
            else low = fee + 1;
        }
        return (cheapest(hours, shifts, low) >> 15) - low * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int hours = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] shifts = new int[m][3];
        for (int[] s : shifts) for (int j = 0; j < 3; j++) s[j] = in.nextInt();
        System.out.println(leastPay(hours, k, shifts));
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
