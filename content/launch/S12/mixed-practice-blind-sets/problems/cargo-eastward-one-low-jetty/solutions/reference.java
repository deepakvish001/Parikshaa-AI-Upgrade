import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = 1000000000000000000L;

    static class Lines {
        int[] points;
        int size = 0;
        long[] slope, base;

        Lines(int room) {
            points = new int[room];
            slope = new long[4 * room + 2];
            base = new long[4 * room + 2];
            Arrays.fill(base, NONE);
        }

        void add(long s, long b) {
            int node = 1, left = 0, right = size - 1;
            while (true) {
                if (base[node] == NONE) { slope[node] = s; base[node] = b; return; }
                int mid = (left + right) / 2;
                if (s * points[mid] + b < slope[node] * points[mid] + base[node]) {
                    long t = s; s = slope[node]; slope[node] = t;
                    t = b; b = base[node]; base[node] = t;
                }
                if (left == right) return;
                if (s * points[left] + b < slope[node] * points[left] + base[node]) { node = 2 * node; right = mid; }
                else { node = 2 * node + 1; left = mid + 1; }
            }
        }

        long lowest(int x) {
            int where = Arrays.binarySearch(points, 0, size, x);
            if (where < 0) where = -where - 1;
            int node = 1, left = 0, right = size - 1;
            long best = NONE;
            while (base[node] != NONE) {
                best = Math.min(best, slope[node] * x + base[node]);
                if (left == right) break;
                int mid = (left + right) / 2;
                if (where <= mid) { node = 2 * node; right = mid; }
                else { node = 2 * node + 1; left = mid + 1; }
            }
            return best;
        }
    }

    // all arrays are 0-indexed, island 1 first. Return the smallest total cost.
    static long cheapestCargo(int n, int[] x, int[] h, int[] r, int[] f) {
        int[] heights = h.clone();
        Arrays.sort(heights);
        int m = 0;
        for (int v : heights) if (m == 0 || heights[m - 1] != v) heights[m++] = v;
        int[] rank = new int[n], count = new int[m + 1];
        for (int i = 0; i < n; i++) rank[i] = Arrays.binarySearch(heights, 0, m, h[i]) + 1;
        for (int i = 1; i < n; i++)
            for (int at = rank[i]; at > 0; at &= at - 1) count[at]++;
        Lines[] cleanTree = new Lines[m + 1], usedTree = new Lines[m + 1];
        for (int at = 1; at <= m; at++) {
            cleanTree[at] = new Lines(count[at]);
            usedTree[at] = new Lines(count[at]);
        }
        Lines anywhere = new Lines(n - 1);
        for (int i = 1; i < n; i++) {
            for (int at = rank[i]; at > 0; at &= at - 1) {
                cleanTree[at].points[cleanTree[at].size++] = x[i];
                usedTree[at].points[usedTree[at].size++] = x[i];
            }
            anywhere.points[anywhere.size++] = x[i];
        }
        long clean = 0, used = NONE;
        for (int i = 0; i < n; i++) {
            if (i > 0) {
                clean = used = NONE;
                for (int at = rank[i]; at > 0; at &= at - 1) {
                    clean = Math.min(clean, cleanTree[at].lowest(x[i]));
                    used = Math.min(used, usedTree[at].lowest(x[i]));
                }
                used = Math.min(used, anywhere.lowest(x[i])) + f[i];  // viz: used
                clean = clean < NONE ? clean + f[i] : NONE;  // viz: clean
            }
            if (i == n - 1) break;
            for (int at = rank[i]; at <= m; at += at & -at) {
                if (cleanTree[at].size == 0) continue;
                if (clean < NONE) cleanTree[at].add(r[i], clean - (long) r[i] * x[i]);
                if (used < NONE) usedTree[at].add(r[i], used - (long) r[i] * x[i]);
            }
            if (clean < NONE) anywhere.add(r[i], clean - (long) r[i] * x[i]);
        }
        return Math.min(clean, used);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] row = new int[4][n];
        for (int k = 0; k < 4; k++)
            for (int i = 0; i < n; i++) row[k][i] = in.nextInt();
        System.out.println(cheapestCargo(n, row[0], row[1], row[2], row[3]));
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
