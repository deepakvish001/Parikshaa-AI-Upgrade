import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, active, group;
    static long crossings;
    static int find(int a) {
    while (parent[a] != a) a = parent[a] = parent[parent[a]];
    return a;
    }
    static void pull(int node) {
    int a = 2 * node, b = a + 1;
    active[node] = active[a] + active[b];
    if (active[a] == 0) group[node] = group[b];
    else if (active[b] == 0) group[node] = group[a];
    else if (group[a] >= 0 && group[b] >= 0 && find(group[a]) == find(group[b])) group[node] = group[a];
    else group[node] = -1;
    }
    static void cross(int node, int low, int high, int left, int right, int cut) {
    if (right <= low || high <= left || active[node] == 0) return;
    if (left <= low && high <= right && group[node] >= 0) {
    crossings += active[node];
    int a = find(cut), b = find(group[node]);
    if (a != b) parent[a] = b;
    return;
    }
    int mid = (low + high) / 2;
    cross(2 * node, low, mid, left, right, cut);
    cross(2 * node + 1, mid, high, left, right, cut);
    pull(node);
    }

    // Return the number of pieces of paper.
    static long countPieces(int n, int[] x1, int[] y1, int[] x2, int[] y2) {
        int m = 0;
        for (int i = 0; i < n; i++) if (y1[i] == y2[i]) m++;
        int[] heights = new int[m];
        for (int i = 0, k = 0; i < n; i++) if (y1[i] == y2[i]) heights[k++] = y1[i];
        Arrays.sort(heights);
        int size = 1;
        while (size < m) size *= 2;
        active = new int[2 * size];
        group = new int[2 * size];
        Arrays.fill(group, -1);
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        crossings = 0;
        long[] events = new long[2 * n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (y1[i] == y2[i]) {
                events[count++] = x1[i] * 1000000L + i;
                events[count++] = x2[i] * 1000000L + 100000 + i;
            } else {
                events[count++] = x1[i] * 1000000L + 200000 + i;
            }
        }
        Arrays.sort(events, 0, count);
        for (int k = 0; k < count; k++) {
            int code = (int) (events[k] % 1000000), kind = code / 100000, i = code % 100000;
            if (kind == 2) {
                cross(1, 0, size, Arrays.binarySearch(heights, 0, m, y1[i]) < 0 ? -Arrays.binarySearch(heights, 0, m, y1[i]) - 1 : 0, -Arrays.binarySearch(heights, 0, m, y2[i]) - 1, i);  // viz: sweep
            } else {
                int node = size + Arrays.binarySearch(heights, y1[i]);
                active[node] = kind == 0 ? 1 : 0;
                group[node] = kind == 0 ? i : -1;
                for (node /= 2; node > 0; node /= 2) pull(node);  // viz: sweep
            }
        }
        int groups = 0;
        for (int i = 0; i < n; i++) if (find(i) == i) groups++;
        return crossings - n + groups + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x1 = new int[n], y1 = new int[n], x2 = new int[n], y2 = new int[n];
        for (int i = 0; i < n; i++) {
            x1[i] = in.nextInt();
            y1[i] = in.nextInt();
            x2[i] = in.nextInt();
            y2[i] = in.nextInt();
        }
        System.out.println(countPieces(n, x1, y1, x2, y2));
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
