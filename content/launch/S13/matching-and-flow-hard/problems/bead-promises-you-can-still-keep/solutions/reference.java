import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static long[] total, low, high;

    static void change(int i, long x) {
        int v = size + i;
        total[v] += x;
        low[v] -= x;
        high[v] += x;
        for (v >>= 1; v > 0; v >>= 1) {
            int a = 2 * v, b = a + 1;
            total[v] = total[a] + total[b];
            low[v] = Math.min(low[a], low[b] - total[a]);
            high[v] = Math.max(high[b], high[a] + total[b]);
        }
    }

    static long room(int i) {
        int v = size + i;
        long bestLow = low[v], bestHigh = high[v] - total[v];
        long after = total[v], before = 0;
        for (; v > 1; v >>= 1) {
            int side = v ^ 1;
            if ((v & 1) == 1) {
                bestHigh = Math.max(bestHigh, high[side] + before);
                before += total[side];
            } else {
                bestLow = Math.min(bestLow, low[side] - after);
                after += total[side];
            }
        }
        return bestLow - bestHigh;
    }

    // events holds {1, model, x} or {2, k, 0}, all counted from 1. Return the promised numbers in order.
    static List<Long> promisedBeads(long[] stock, int[] left, int[] right, int[][] events) {
        int n = left.length;
        long[] pre = new long[stock.length + 1];
        for (int j = 0; j < stock.length; j++) pre[j + 1] = pre[j] + stock[j];
        size = 1;
        while (size < n) size *= 2;
        long inf = 1000000000000000L;
        total = new long[2 * size];
        low = new long[2 * size];
        high = new long[2 * size];
        Arrays.fill(low, inf);
        Arrays.fill(high, -inf);
        for (int i = 0; i < n; i++) {
            low[size + i] = pre[right[i]];
            high[size + i] = pre[left[i] - 1];
        }
        for (int v = size - 1; v > 0; v--) {
            low[v] = Math.min(low[2 * v], low[2 * v + 1]);
            high[v] = Math.max(high[2 * v], high[2 * v + 1]);
        }
        long[] got = new long[events.length + 1];
        List<Long> answer = new ArrayList<>();
        for (int e = 1; e <= events.length; e++) {
            int i = events[e - 1][1], x = events[e - 1][2];
            if (events[e - 1][0] == 1) {
                got[e] = Math.min(x, room(i - 1));  // viz: ask
                change(i - 1, got[e]);
                answer.add(got[e]);
            } else {
                change(events[i - 1][1] - 1, -got[i]);  // viz: cancel
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), q = in.nextInt();
        long[] stock = new long[m];
        for (int j = 0; j < m; j++) stock[j] = in.nextLong();
        int[] left = new int[n], right = new int[n];
        for (int i = 0; i < n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 1) e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : promisedBeads(stock, left, right, events)) out.append(x).append('\n');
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
