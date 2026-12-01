import java.io.*;
import java.util.*;

public class Main {
    // The spike is a stack kept in arrays with a size counter. slips[i] is the i-th slip from the bottom.
    // pre[i] is the total of the bottom i slips, so pre[0] = 0. Totals reach about 6 * 10^13: long.
    static long[] slips;
    static long[] pre;
    static int size = 0;

    static void pushSlip(long x) {
        slips[size] = x;
        pre[size + 1] = pre[size] + x;
        size++;
        long worth = pre[size];  // viz: push
    }

    static void pullSlip() {
        if (size == 0) return;  // an empty spike: nothing happens
        long x = slips[size - 1];
        int left = size - 1;  // viz: pull
        size = left;  // pre[0..size] still holds the right totals of the bottom slips
    }

    static long topTotal(long k) {
        int s = size;
        int take = (int) Math.min(k, (long) s);  // fewer than k slips: take all of them
        long ans = pre[s] - pre[s - take];  // viz: ask
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        slips = new long[q + 1];
        pre = new long[q + 2];
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String c = in.next();
            if (c.equals("+")) {
                pushSlip(in.nextLong());
            } else if (c.equals("-")) {
                pullSlip();
            } else {
                out.append(topTotal(in.nextLong())).append('\n');
            }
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
