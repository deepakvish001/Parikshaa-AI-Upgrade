import java.io.*;
import java.util.*;

public class Main {
    static int size, total, joins = 0;
    static int[][] work;
    static List<List<int[]>> block = new ArrayList<>();
    static int[] up, many, hung;
    static long[] tag;  // the meter of x is the sum of the tags from x up to its root
    static List<Long> readings = new ArrayList<>();

    static void spread(int[] t, int last) {  // open during work[t[2]..last-1]
        int first = t[2] + size;
        for (last += size; first < last; first /= 2, last /= 2) {
            if ((first & 1) == 1) block.get(first++).add(t);
            if ((last & 1) == 1) block.get(--last).add(t);
        }
    }

    static int root(int x) {
        while (up[x] != x) x = up[x];
        return x;
    }

    static void visit(int node, int first, int width) {
        if (first >= total) return;
        int mark = joins;
        for (int[] t : block.get(node)) {
            int a = root(t[0]), b = root(t[1]);
            if (a == b) continue;
            if (many[a] > many[b]) {
                int s = a;
                a = b;
                b = s;
            }
            up[a] = b;
            many[b] += many[a];
            tag[a] -= tag[b];
            hung[joins++] = a;
        }
        if (width == 1) {
            int x = work[first][1];
            if (work[first][0] == 3) {
                x = root(x);
                tag[x] += work[first][2];  // viz: leak
            } else {
                long meter = tag[x];
                while (up[x] != x) {
                    x = up[x];
                    meter += tag[x];
                }
                readings.add(meter);  // viz: read
            }
        } else {
            visit(2 * node, first, width / 2);
            visit(2 * node + 1, first + width / 2, width / 2);
        }
        while (joins > mark) {
            int a = hung[--joins], b = up[a];
            tag[a] += tag[b];
            many[b] -= many[a];
            up[a] = a;
        }
    }

    // events[i] is {1, a, b}, {2, i, 0}, {3, c, g} or {4, c, 0}. Return the values of all readings.
    static List<Long> gasReadings(int n, int[][] events) {
        work = new int[events.length][];  // the leaks and the readings: the time line
        for (int[] e : events) if (e[0] >= 3) work[total++] = e;
        size = 1;
        while (size < total) size *= 2;
        for (int i = 0; i < 2 * size; i++) block.add(new ArrayList<>(1));
        List<int[]> tunnels = new ArrayList<>();
        int now = 0;
        for (int[] e : events) {
            if (e[0] == 1) {
                tunnels.add(new int[] {e[1], e[2], now});
            } else if (e[0] == 2) {
                spread(tunnels.get(e[1] - 1), now);
                tunnels.set(e[1] - 1, null);
            } else {
                now++;
            }
        }
        for (int[] t : tunnels) if (t != null) spread(t, now);
        up = new int[n + 1];
        many = new int[n + 1];
        hung = new int[n + 1];
        tag = new long[n + 1];
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            many[i] = 1;
        }
        visit(1, 0, size);
        return readings;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] % 2 == 1) e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : gasReadings(n, events)) out.append(x).append('\n');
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
