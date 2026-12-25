import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] values, count;
    static long[] total;

    static int below(long limit) {
        int lo = 0, hi = values.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (values[mid] <= limit) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static void put(int value, int sign) {
        for (int node = size + below(value) - 1; node > 0; node /= 2) {
            total[node] += (long) sign * value;
            count[node] += sign;
        }
    }

    // events[j] = {1, i, x} load of line i becomes x, {2, s, 0} trial from capacity s.
    static List<long[]> hubRuns(int[] load, int[][] events) {
        int n = load.length;
        int[] all = new int[n + events.length];
        int m = 0;
        for (int d : load) all[m++] = d;
        for (int[] e : events)
            if (e[0] == 1) all[m++] = e[2];
        Arrays.sort(all, 0, m);
        int u = 0;
        for (int i = 0; i < m; i++)
            if (u == 0 || all[i] != all[u - 1]) all[u++] = all[i];
        values = Arrays.copyOf(all, u);
        size = 1;
        while (size <= u) size *= 2;
        total = new long[2 * size];
        count = new int[2 * size];
        int[] now = load.clone();
        for (int d : load) put(d, 1);
        List<long[]> answers = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) {
                put(now[e[1] - 1], -1);
                put(e[2], 1);
                now[e[1] - 1] = e[2];
                continue;
            }
            long capacity = e[1];
            int lines = 0;
            while (true) {
                long have = 0;
                lines = 0;
                for (int lo = size, hi = size + below(capacity); lo < hi; lo /= 2, hi /= 2)
                    if ((hi & 1) == 1) {
                        --hi;
                        have += total[hi];
                        lines += count[hi];
                    }
                if (e[1] + have == capacity) break;  // viz: jump
                capacity = e[1] + have;
            }
            answers.add(new long[] {capacity, lines});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] load = new int[n];
        for (int i = 0; i < n; i++) load[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] p : hubRuns(load, events)) out.append(p[0]).append(' ').append(p[1]).append('\n');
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
