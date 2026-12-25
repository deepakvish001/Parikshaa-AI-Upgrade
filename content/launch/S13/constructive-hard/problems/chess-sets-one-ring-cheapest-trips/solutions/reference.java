import java.io.*;
import java.util.*;

public class Main {
    // a and b are 1-based, roads[j] = {u, v, c}. Return the trips {x, y, w} in order.
    static List<long[]> cheapestTrips(int n, int[] a, int[] b, int[][] roads) {
        List<List<int[]>> adj = new ArrayList<>();
        List<List<long[]>> out = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            adj.add(new ArrayList<>());
            out.add(new ArrayList<>());
        }
        for (int[] r : roads) {
            adj.get(r[0]).add(new int[] {r[1], r[2]});
            adj.get(r[1]).add(new int[] {r[0], r[2]});
        }
        long[] extra = new long[n + 1];
        int[] waits = new int[n + 1], deg = new int[n + 1], line = new int[n];
        int size = 0;
        for (int v = 1; v <= n; v++) {
            extra[v] = a[v] - b[v];
            deg[v] = adj.get(v).size();
            if (deg[v] == 1) line[size++] = v;
        }
        for (int i = 0; i < size; i++) {
            int v = line[i];
            deg[v] = 0;
            for (int[] e : adj.get(v)) {
                int u = e[0];
                if (deg[u] == 0) continue;
                send(out, waits, v, u, extra[v]);
                extra[u] += extra[v];  // viz: peel
                if (--deg[u] == 1) line[size++] = u;
            }
        }
        int start = 1;
        while (deg[start] == 0) start++;
        int[] ring = new int[n];
        long[] flow = new long[n];
        int len = 0, v = start, before = 0;
        long total = 0;
        Map<Long, Long> saved = new HashMap<>();
        do {
            int to = 0;
            long fee = 0;
            for (int[] e : adj.get(v)) {
                if (deg[e[0]] > 0 && e[0] != before) {
                    to = e[0];
                    fee = e[1];
                    break;
                }
            }
            total += extra[v];
            ring[len] = v;
            flow[len++] = total;
            saved.merge(total, fee, Long::sum);  // viz: ring
            before = v;
            v = to;
        } while (v != start);
        long shift = 0, most = 0;
        for (Map.Entry<Long, Long> s : saved.entrySet()) {
            if (s.getValue() > most) {
                most = s.getValue();
                shift = s.getKey();
            }
        }
        for (int i = 0; i < len; i++) send(out, waits, ring[i], ring[(i + 1) % len], flow[i] - shift);
        List<long[]> trips = new ArrayList<>();
        size = 0;
        for (int x = 1; x <= n; x++) if (waits[x] == 0) line[size++] = x;
        for (int i = 0; i < size; i++) {
            for (long[] t : out.get(line[i])) {
                trips.add(new long[] {line[i], t[0], t[1]});
                if (--waits[(int) t[0]] == 0) line[size++] = (int) t[0];
            }
        }
        return trips;
    }

    static void send(List<List<long[]>> out, int[] waits, int x, int y, long w) {
        if (w == 0) return;
        if (w < 0) {
            send(out, waits, y, x, -w);
            return;
        }
        out.get(x).add(new long[] {y, w});
        waits[y]++;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1], b = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        for (int i = 1; i <= n; i++) b[i] = in.nextInt();
        int[][] roads = new int[n][3];
        for (int[] r : roads) for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        List<long[]> trips = cheapestTrips(n, a, b, roads);
        StringBuilder sb = new StringBuilder();
        sb.append(trips.size()).append('\n');
        for (long[] t : trips) sb.append(t[0]).append(' ').append(t[1]).append(' ').append(t[2]).append('\n');
        System.out.print(sb);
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
