import java.io.*;
import java.util.*;

public class Main {
    static long[] dist;
    static PriorityQueue<long[]> heap;

    static void reach(int node, long when) {
        if (dist[node] < 0 || when < dist[node]) {
            dist[node] = when;
            heap.add(new long[] {when, node});
        }
    }

    // route j: period[j], stops routes[j], driving times rides[j]. Return the minute or -1.
    static long earliestArrival(int n, int[] period, int[][] routes, int[][] rides) {
        int total = 0;
        for (int[] route : routes) total += route.length;
        int[] head = new int[n + 1], nxt = new int[total], seatStop = new int[total], seatLeg = new int[total];
        long[] seatOffset = new long[total], seatPeriod = new long[total];
        Arrays.fill(head, -1);
        int size = 0;
        for (int j = 0; j < routes.length; j++) {
            long offset = 0;
            for (int i = 0; i < routes[j].length; i++) {
                int leg = i < rides[j].length ? rides[j][i] : 0;
                int stop = routes[j][i];
                if (leg > 0) {
                    nxt[size] = head[stop];
                    head[stop] = size;
                }
                seatStop[size] = stop;
                seatLeg[size] = leg;
                seatOffset[size] = offset;
                seatPeriod[size] = period[j];
                offset += leg;
                size++;
            }
        }
        dist = new long[n + 1 + total];
        Arrays.fill(dist, -1);
        heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        reach(1, 0);
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long now = top[0];
            int node = (int) top[1];
            if (now != dist[node]) continue;
            if (node == n) return now;
            long seen = now;  // viz: pop
            if (node <= n) {
                for (int s = head[node]; s >= 0; s = nxt[s]) {
                    long p = seatPeriod[s], o = seatOffset[s];
                    long leaves = o + (Math.max(0, now - o) + p - 1) / p * p;
                    reach(n + 2 + s, leaves + seatLeg[s]);
                }
            } else {
                int s = node - n - 1;
                reach(seatStop[s], now);
                if (seatLeg[s] > 0) reach(node + 1, now + seatLeg[s]);
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), r = in.nextInt();
        int[] period = new int[r];
        int[][] routes = new int[r][], rides = new int[r][];
        for (int j = 0; j < r; j++) {
            period[j] = in.nextInt();
            int k = in.nextInt();
            routes[j] = new int[k];
            rides[j] = new int[k - 1];
            for (int i = 0; i < k; i++) routes[j][i] = in.nextInt();
            for (int i = 0; i + 1 < k; i++) rides[j][i] = in.nextInt();
        }
        System.out.println(earliestArrival(n, period, routes, rides));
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
