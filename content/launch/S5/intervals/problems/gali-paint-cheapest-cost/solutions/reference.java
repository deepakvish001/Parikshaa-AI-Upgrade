import java.io.*;
import java.util.*;

public class Main {
    // offers[i] = {l, r, c}: this painter can paint any metre of [l, r) for c rupees per metre.
    // Returns the cheapest cost to paint [0, length), or -1 if some metre has no offer.
    static long cheapestPaint(int length, int[][] offers) {
        Arrays.sort(offers, (a, b) -> Integer.compare(a[0], b[0]));
        int n = offers.length;
        // min-heap of {c, r} for the offers that have started; old ones are removed lazily
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int i = 0, x = 0;
        long total = 0;  // can reach 10^6 * 10^4 = 10^10: needs a long
        while (x < length) {
            while (i < n && offers[i][0] <= x) {
                heap.add(new int[] {offers[i][2], offers[i][1]});
                i++;
            }
            while (!heap.isEmpty() && heap.peek()[1] <= x) heap.poll();  // ended at or before x
            if (heap.isEmpty()) return -1;                                // nobody can paint metre x
            int c = heap.peek()[0], r = heap.peek()[1];
            int nxt = Math.min(r, length);
            if (i < n) nxt = Math.min(nxt, offers[i][0]);
            total += (long) c * (nxt - x);  // viz: paint
            x = nxt;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int length = in.nextInt(), n = in.nextInt();
            int[][] offers = new int[n][3];
            for (int i = 0; i < n; i++) {
                offers[i][0] = in.nextInt();
                offers[i][1] = in.nextInt();
                offers[i][2] = in.nextInt();
            }
            out.append(cheapestPaint(length, offers)).append('\n');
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
