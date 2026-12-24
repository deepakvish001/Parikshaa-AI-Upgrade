import java.io.*;
import java.util.*;

public class Main {
    static int[] ys, have;
    static long[] one, two;

    static void change(int node, int lo, int hi, int a, int b, int v) {
        if (a <= lo && hi <= b) {
            have[node] += v;
        } else {
            int mid = (lo + hi) / 2;
            if (a < mid) change(2 * node, lo, mid, a, b, v);
            if (b > mid) change(2 * node + 1, mid, hi, a, b, v);
        }
        long full = ys[hi] - ys[lo];
        boolean leaf = hi - lo == 1;
        int left = 2 * node;
        if (have[node] >= 2) {
            one[node] = two[node] = full;
        } else if (have[node] == 1) {
            one[node] = full;
            two[node] = leaf ? 0 : one[left] + one[left + 1];
        } else {
            one[node] = leaf ? 0 : one[left] + one[left + 1];
            two[node] = leaf ? 0 : two[left] + two[left + 1];
        }
    }

    static long seenTwice(int[][] cameras) {
        int n = cameras.length;
        int[] all = new int[2 * n];
        for (int i = 0; i < n; i++) {
            all[2 * i] = cameras[i][1];
            all[2 * i + 1] = cameras[i][3];
        }
        ys = Arrays.stream(all).sorted().distinct().toArray();
        int[][] events = new int[2 * n][];
        for (int i = 0; i < n; i++) {
            int[] r = cameras[i];
            int a = Arrays.binarySearch(ys, r[1]), b = Arrays.binarySearch(ys, r[3]);
            events[2 * i] = new int[] {r[0], a, b, 1};
            events[2 * i + 1] = new int[] {r[2], a, b, -1};
        }
        Arrays.sort(events, (p, q) -> p[0] != q[0] ? Integer.compare(p[0], q[0]) : p[3] - q[3] != 0 ? q[3] - p[3] : 0);
        have = new int[4 * ys.length];
        one = new long[4 * ys.length];
        two = new long[4 * ys.length];
        long area = 0;
        int prev = events[0][0];
        for (int[] e : events) {
            area += two[1] * (e[0] - prev);
            prev = e[0];
            change(1, 0, ys.length - 1, e[1], e[2], e[3]);  // viz: edge
        }
        return area;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] cameras = new int[n][4];
        for (int[] r : cameras)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        System.out.println(seenTwice(cameras));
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
