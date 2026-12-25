import java.io.*;
import java.util.*;

public class Main {
    static long[] tw, tp;

    static void add(int i, long dw, long dp) {
        for (; i < tw.length; i += i & -i) {
            tw[i] += dw;
            tp[i] += dp;
        }
    }

    static long sum(long[] tree, int i) {
        long total = 0;
        for (; i > 0; i &= i - 1) total += tree[i];
        return total;
    }

    // place[i], load[i] belong to house i+1. Return {house, loss} for every message of type 2.
    static List<long[]> transformerSpots(int n, int[] place, int[] load, int[][] ops) {
        int[] value = new int[n + 1];
        tw = new long[n + 1];
        tp = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            value[i] = load[i - 1];
            add(i, value[i], (long) value[i] * place[i - 1]);
        }
        List<long[]> out = new ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 1) {
                int i = op[1];
                long dw = op[2] - value[i];
                value[i] = op[2];
                add(i, dw, dw * place[i - 1]);
                continue;
            }
            long w0 = sum(tw, op[1] - 1), p0 = sum(tp, op[1] - 1);
            long w1 = sum(tw, op[2]), p1 = sum(tp, op[2]);
            long total = w1 - w0;
            if (total == 0) {
                out.add(new long[] {op[1], 0});
                continue;
            }
            long need = w0 + (total + 1) / 2;
            int at = 0;
            for (int step = Integer.highestOneBit(n); step > 0; step >>= 1) {
                if (at + step <= n && tw[at + step] < need) {  // viz: down
                    at += step;
                    need -= tw[at];
                }
            }
            int s = at + 1;
            long wm = sum(tw, s), pm = sum(tp, s), x = place[s - 1];
            long loss = x * (wm - w0) - (pm - p0) + (p1 - pm) - x * (w1 - wm);
            out.add(new long[] {s, loss});  // viz: found
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] place = new int[n], load = new int[n];
        for (int i = 0; i < n; i++) place[i] = in.nextInt();
        for (int i = 0; i < n; i++) load[i] = in.nextInt();
        int[][] ops = new int[q][3];
        for (int[] op : ops) for (int k = 0; k < 3; k++) op[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] a : transformerSpots(n, place, load, ops)) out.append(a[0]).append(' ').append(a[1]).append('\n');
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
