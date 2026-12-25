import java.io.*;
import java.util.*;

public class Main {
    static int[] to, link, first;
    static long[] room, price;
    static int edges;

    static void half(int x, int y, long cap, long cost) {
        to[edges] = y;
        room[edges] = cap;
        price[edges] = cost;
        link[edges] = first[x];
        first[x] = edges++;
    }

    static void join(int x, int y, long cap, long cost) {
        half(x, y, cap, cost);
        half(y, x, 0, -cost);
    }

    // rules[r] = {i, j, c, p} with baths numbered from 1. Return the smallest cost.
    static long cheapestSetting(long[] a, long[] u, long[] d, int[][] rules) {
        int n = a.length, start = n + 1, end = n + 2;
        int most = 2 * (3 * n + rules.length + 1);
        to = new int[most];
        link = new int[most];
        room = new long[most];
        price = new long[most];
        first = new int[n + 3];
        Arrays.fill(first, -1);
        edges = 0;
        for (int i = 0; i < n; i++) {
            join(i + 1, 0, u[i], 0);
            join(0, i + 1, d[i], 0);
        }
        long total = 0, left = 0;
        long[] extra = new long[n + 1];
        for (int[] r : rules) {
            long value = a[r[0] - 1] - a[r[1] - 1] - r[2];
            if (value > 0) {
                total += value * r[3];
                extra[r[1]] += r[3];
                extra[r[0]] -= r[3];
                join(r[1], r[0], r[3], value);
            } else {
                join(r[0], r[1], r[3], -value);
            }
        }
        for (int x = 0; x <= n; x++) {
            if (extra[x] > 0) {
                join(start, x, extra[x], 0);
                left += extra[x];
            } else if (extra[x] < 0) {
                join(x, end, -extra[x], 0);
            }
        }
        long[] high = new long[n + 3];
        while (left > 0) {
            long[] dist = new long[n + 3];
            int[] came = new int[n + 3];
            Arrays.fill(dist, 1L << 60);
            Arrays.fill(came, -1);
            dist[start] = 0;
            PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
            heap.add(new long[] {0, start});
            while (!heap.isEmpty()) {
                long[] top = heap.poll();
                int x = (int) top[1];
                if (top[0] > dist[x]) continue;
                for (int e = first[x]; e >= 0; e = link[e]) {
                    if (room[e] == 0) continue;
                    int y = to[e];
                    long w = top[0] + high[x] + price[e] - high[y];
                    if (w < dist[y]) {
                        dist[y] = w;
                        came[y] = e;
                        heap.add(new long[] {w, y});
                    }
                }
            }
            for (int x = 0; x < n + 3; x++) high[x] += Math.min(dist[x], dist[end]);
            long push = left;
            for (int x = end; x != start; x = to[came[x] ^ 1]) push = Math.min(push, room[came[x]]);
            for (int x = end; x != start; x = to[came[x] ^ 1]) {
                room[came[x]] -= push;
                room[came[x] ^ 1] += push;
            }
            left -= push;
            total -= push * (high[end] - high[start]);  // viz: path
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], u = new long[n], d = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            u[i] = in.nextLong();
            d[i] = in.nextLong();
        }
        int[][] rules = new int[m][4];
        for (int[] r : rules) for (int x = 0; x < 4; x++) r[x] = in.nextInt();
        System.out.println(cheapestSetting(a, u, d, rules));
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
