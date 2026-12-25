import java.io.*;
import java.util.*;

public class Main {
    static int[] count, group, root;
    static int merged = 0, meetings = 0;

    static int lead(int a) {
        while (root[a] != a) a = root[a] = root[root[a]];
        return a;
    }

    static void push(int node) {
        if (group[node] < 0) return;
        for (int child = 2 * node; child <= 2 * node + 1; child++)
            if (count[child] > 0) group[child] = group[node];
    }

    static void pull(int node) {
        int a = 2 * node, b = a + 1;
        count[node] = count[a] + count[b];
        if (count[a] == 0) group[node] = group[b];
        else if (count[b] == 0) group[node] = group[a];
        else if (group[a] >= 0 && group[b] >= 0 && lead(group[a]) == lead(group[b])) group[node] = group[a];
        else group[node] = -1;
    }

    static void change(int node, int lo, int hi, int at, int beam) {
        if (lo == hi) {
            count[node] = beam < 0 ? 0 : 1;
            group[node] = beam;
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (at <= mid) change(2 * node, lo, mid, at, beam);
        else change(2 * node + 1, mid + 1, hi, at, beam);
        pull(node);
    }

    static void take(int node, int lo, int hi, int left, int right, int beam) {
        if (right < lo || hi < left || count[node] == 0) return;
        if (left <= lo && hi <= right && group[node] >= 0) {
            meetings += count[node];
            int a = lead(group[node]), b = lead(beam);
            if (a != b) {
                root[a] = b;
                merged++;
            }
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        take(2 * node, lo, mid, left, right, beam);
        take(2 * node + 1, mid + 1, hi, left, right, beam);
        pull(node);
    }

    static int lower(int[] a, int size, int key) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < key) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int sealedPatches(int n, int[] x1, int[] y1, int[] x2, int[] y2) {
        int[] all = new int[n];
        int flat = 0;
        for (int i = 0; i < n; i++)
            if (y1[i] == y2[i]) all[flat++] = y1[i];
        Arrays.sort(all, 0, flat);
        int size = 0;
        for (int i = 0; i < flat; i++)
            if (size == 0 || all[size - 1] != all[i]) all[size++] = all[i];
        count = new int[4 * size + 4];
        group = new int[4 * size + 4];
        Arrays.fill(group, -1);
        root = new int[n];
        for (int i = 0; i < n; i++) root[i] = i;
        long[] events = new long[2 * n];
        int m = 0;
        for (int i = 0; i < n; i++) {
            if (y1[i] == y2[i]) {
                events[m++] = ((long) x1[i] << 20) | i;
                events[m++] = ((long) x2[i] << 20) | (2L << 16) | i;
            } else events[m++] = ((long) x1[i] << 20) | (1L << 16) | i;
        }
        Arrays.sort(events, 0, m);
        for (int e = 0; e < m; e++) {
            int kind = (int) (events[e] >> 16) & 15, i = (int) events[e] & 65535;
            if (kind == 1) {
                int left = lower(all, size, y1[i]);
                int right = lower(all, size, y2[i] + 1) - 1;
                if (left <= right) take(1, 0, size - 1, left, right, i);  // viz: beam
            } else {
                change(1, 0, size - 1, lower(all, size, y1[i]), kind == 0 ? i : -1);  // viz: flat
            }
        }
        return meetings - merged;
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
        System.out.println(sealedPatches(n, x1, y1, x2, y2));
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
