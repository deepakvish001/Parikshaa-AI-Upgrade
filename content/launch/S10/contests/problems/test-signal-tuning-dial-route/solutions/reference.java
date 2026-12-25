import java.io.*;
import java.util.*;

public class Main {
    static List<int[]> ports = new ArrayList<>(); // {tower, channel}
    static List<List<long[]>> out = new ArrayList<>();
    static HashMap<Long, Integer> ids = new HashMap<>();

    static int port(int u, int c) {
        long key = u * 2000000L + c;
        Integer x = ids.get(key);
        if (x != null) return x;
        ids.put(key, ports.size());
        ports.add(new int[] {u, c});
        out.add(new ArrayList<>());
        return ports.size() - 1;
    }

    // links[i] = {u, v, t, c}. Return the smallest time, or -1.
    static long fastestSignal(int n, int D, int a, int b, int s, int[][] links) {
        if (n == 1) return 0;
        int start = port(1, s);
        for (int[] e : links) {
            int x = port(e[0], e[3]), y = port(e[1], e[3]);
            out.get(x).add(new long[] {y, e[2]});
            out.get(y).add(new long[] {x, e[2]});
        }
        Integer[] order = new Integer[ports.size()];
        for (int i = 0; i < order.length; i++) order[i] = i;
        Arrays.sort(order, (p, q) -> ports.get(p)[0] != ports.get(q)[0]
                ? Integer.compare(ports.get(p)[0], ports.get(q)[0])
                : Integer.compare(ports.get(p)[1], ports.get(q)[1]));
        int first = 0;
        for (int i = 0; i < order.length; i++) {
            int x = order[i];
            int u = ports.get(x)[0];
            if (ports.get(order[first])[0] != u) first = i;
            int y = i + 1 < order.length && ports.get(order[i + 1])[0] == u ? order[i + 1] : order[first];
            long gap = ((ports.get(y)[1] - ports.get(x)[1]) % D + D) % D;
            if (x != y) {
                out.get(x).add(new long[] {y, a * gap});
                out.get(y).add(new long[] {x, b * gap});
            }
        }
        long[] best = new long[ports.size()];
        Arrays.fill(best, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        best[start] = 0;
        heap.add(new long[] {0, start});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d > best[x]) continue;
            if (ports.get(x)[0] == n) return d;  // viz: pop
            for (long[] e : out.get(x)) {
                int y = (int) e[0];
                if (d + e[1] < best[y]) {
                    best[y] = d + e[1];
                    heap.add(new long[] {best[y], y});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), D = in.nextInt();
        int a = in.nextInt(), b = in.nextInt(), s = in.nextInt();
        int[][] links = new int[m][4];
        for (int[] e : links) for (int i = 0; i < 4; i++) e[i] = in.nextInt();
        System.out.println(fastestSignal(n, D, a, b, s, links));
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
