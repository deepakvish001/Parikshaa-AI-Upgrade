import java.io.*;
import java.util.*;

public class Main {
    static long[] one, two;
    static int size;

    static void point(int pos, long u, long v) {
        for (; pos <= size; pos += pos & -pos) {
            one[pos] += u;
            two[pos] += v;
        }
    }

    static void add(long[] e) {
        point((int) e[0], e[2], e[2] * (e[0] - 1));
        point((int) e[1] + 1, -e[2], -e[2] * e[1]);
    }

    static long upto(long i) {
        long u = 0, v = 0;
        for (int pos = (int) i; pos > 0; pos &= pos - 1) {
            u += one[pos];
            v += two[pos];
        }
        return u * i - v;
    }

    // events[d] = {x, y, w}; inspectors[j] = {l, r, s, need}. Return the days (or -1).
    static int[] reachDays(int n, long[][] events, long[][] inspectors) {
        int m = events.length, q = inspectors.length;
        size = n;
        one = new long[n + 2];
        two = new long[n + 2];
        int[] head = new int[m + 1], next = new int[q];
        Arrays.fill(head, -1);
        for (int j = 0; j < q; j++) {
            int s = (int) inspectors[j][2];
            next[j] = head[s];
            head[s] = j;
        }
        long[] target = new long[q];
        for (int day = 1; day <= m; day++) {
            for (int j = head[day]; j >= 0; j = next[j]) target[j] = inspectors[j][3] + upto(inspectors[j][1]) - upto(inspectors[j][0] - 1);
            add(events[day - 1]);
        }
        int[] lo = new int[q], hi = new int[q];
        for (int j = 0; j < q; j++) {
            lo[j] = (int) inspectors[j][2];
            hi[j] = m + 1;
        }
        while (true) {
            Arrays.fill(head, -1);
            boolean active = false;
            for (int j = 0; j < q; j++)
                if (lo[j] < hi[j]) {
                    int mid = (lo[j] + hi[j]) / 2;
                    next[j] = head[mid];
                    head[mid] = j;
                    active = true;
                }
            if (!active) break;
            Arrays.fill(one, 0);
            Arrays.fill(two, 0);
            for (int day = 1; day <= m; day++) {
                add(events[day - 1]);
                for (int j = head[day]; j >= 0; j = next[j]) {
                    if (upto(inspectors[j][1]) - upto(inspectors[j][0] - 1) >= target[j]) hi[j] = day;  // viz: test
                    else lo[j] = day + 1;
                }
            }
        }
        for (int j = 0; j < q; j++)
            if (lo[j] > m) lo[j] = -1;
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[][] events = new long[m][3], inspectors = new long[q][4];
        for (long[] e : events) for (int i = 0; i < 3; i++) e[i] = in.nextLong();
        for (long[] e : inspectors) for (int i = 0; i < 4; i++) e[i] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (int d : reachDays(n, events, inspectors)) sb.append(d).append('\n');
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
