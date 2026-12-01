import java.io.*;
import java.util.*;

public class Main {
    // WRONG: on a tie in width it moves the answer to the later band, so it prints the largest lo,
    // not the smallest one.
    // k-way merge: the heap holds one {price, shop, index} per shop, the cheapest price not yet passed.
    // The heads always hold one price from every shop, so [smallest head, largest head] covers all shops.
    // Each pop of a new smallest price lo gives the narrowest band that starts at lo.
    // Returns {lo, hi, how many different lo give the narrowest width}.
    static long[] narrowestBand(long[][] shops) {
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> {
            if (a[0] != b[0]) return Long.compare(a[0], b[0]);
            return Long.compare(a[1], b[1]);
        });
        long curMax = 0;
        for (int j = 0; j < shops.length; j++) {
            heap.add(new long[] {shops[j][0], j, 0});
            curMax = Math.max(curMax, shops[j][0]);
        }
        long best = -1, lo = 0, hi = 0, last = -1, count = 0;
        while (true) {
            long[] top = heap.poll();
            long v = top[0];
            int j = (int) top[1], idx = (int) top[2];
            long width = curMax - v;
            if (best == -1 || width < best) {
                best = width;
                lo = v;
                hi = curMax;
                count = 1;
                last = v;
            } else if (width == best && v != last) {
                count++;
                last = v;
                lo = v;  // WRONG: moves the answer to the later band on a tie
                hi = curMax;
            }
            if (idx + 1 == shops[j].length) break;  // shop j has no price left
            long nxt = shops[j][idx + 1];
            heap.add(new long[] {nxt, j, idx + 1});
            curMax = Math.max(curMax, nxt);
        }
        return new long[] {lo, hi, count};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            long[][] shops = new long[k][];
            for (int j = 0; j < k; j++) {
                int m = in.nextInt();
                shops[j] = new long[m];
                for (int i = 0; i < m; i++) shops[j][i] = in.nextLong();
            }
            long[] r = narrowestBand(shops);
            out.append(r[0]).append(' ').append(r[1]).append(' ').append(r[2]).append('\n');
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
