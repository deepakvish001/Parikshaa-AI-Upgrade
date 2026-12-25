import java.io.*;
import java.util.*;

public class Main {
    // An event is {x, y, w, ask}: a gap between neighbouring files of a case (ask = -1), or a question about x..y.
    static int[][] events;
    static long[] answers;
    static int[] tree;
    static int[] room, start, used;
    static int made;

    static void gap(int u, int v, int sign) {
        events[made++] = new int[] {u, v, sign * (v - u), -1};
    }

    // ids: the events lo..hi-1, ordered by left end (larger first, gaps before questions).
    static void solve(int lo, int hi, int[] ids) {
        if (hi - lo < 2) return;
        int mid = (lo + hi) / 2;
        int[] left = new int[mid - lo], right = new int[hi - mid];
        int a = 0, b = 0;
        for (int i : ids) {
            int[] e = events[i];
            if (i < mid) {
                left[a++] = i;
                if (e[3] < 0)
                    for (int x = e[1]; x < tree.length; x += x & -x) tree[x] += e[2];
            } else {
                right[b++] = i;
                if (e[3] >= 0) {
                    long total = 0;
                    for (int r = e[1]; r > 0; r &= r - 1) total += tree[r];
                    answers[e[3]] += total;
                }
            }
        }
        for (int i : left)
            if (events[i][3] < 0)
                for (int x = events[i][1]; x < tree.length; x += x & -x) tree[x] = 0;
        solve(lo, mid, left);
        solve(mid, hi, right);
    }

    static void run(int n) {
        tree = new int[n + 1];
        int[] count = new int[2 * n + 3];
        for (int i = 0; i < made; i++) count[2 * (n - events[i][0]) + (events[i][3] < 0 ? 0 : 1) + 1]++;
        for (int i = 1; i < count.length; i++) count[i] += count[i - 1];
        int[] order = new int[made];
        for (int i = 0; i < made; i++) order[count[2 * (n - events[i][0]) + (events[i][3] < 0 ? 0 : 1)]++] = i;
        solve(0, made, order);
    }

    // Index of the first place >= x in the sorted block of one case.
    static int where(int id, int x) {
        int at = Arrays.binarySearch(room, start[id], start[id] + used[id], x);
        return at < 0 ? -at - 1 : at;
    }
    // cases[i] is the case number at place i + 1; entries are {1, p, c} or {2, l, r}.
    static long[] spreadTotals(int[] cases, int[][] entries) {
        int n = cases.length, q = entries.length;
        int[] ids = Arrays.copyOf(cases, n + q);
        int total = n, asked = 0;
        for (int[] e : entries) {
            if (e[0] == 1) ids[total++] = e[2];
            else asked++;
        }
        int[] sorted = Arrays.copyOf(ids, total);
        Arrays.sort(sorted);
        int[] number = new int[total];
        start = new int[total + 1];
        used = new int[total];
        for (int i = 0; i < total; i++) {
            number[i] = Arrays.binarySearch(sorted, ids[i]);
            start[number[i] + 1]++;
        }
        for (int i = 0; i < total; i++) start[i + 1] += start[i];
        room = new int[total];
        int[] now = new int[n + 1];
        events = new int[n + 7 * q + 1][];
        answers = new long[asked];
        made = 0;
        for (int p = 1; p <= n; p++) {
            int id = now[p] = number[p - 1];
            if (used[id] > 0) gap(room[start[id] + used[id] - 1], p, 1);
            room[start[id] + used[id]++] = p;
        }
        int next = n, ask = 0;
        for (int[] e : entries) {
            int x = e[1], y = e[2];
            if (e[0] == 2) {
                events[made++] = new int[] {x, y, 0, ask++};  // viz: ask
                continue;
            }
            int to = number[next++], from = now[x];
            if (to == from) continue;
            int i = where(from, x), end = start[from] + used[from];
            int u = i > start[from] ? room[i - 1] : 0, v = i + 1 < end ? room[i + 1] : 0;
            if (u > 0) gap(u, x, -1);
            if (v > 0) gap(x, v, -1);
            if (u > 0 && v > 0) gap(u, v, 1);
            System.arraycopy(room, i + 1, room, i, end - i - 1);
            used[from]--;
            i = where(to, x);
            end = start[to] + used[to];
            u = i > start[to] ? room[i - 1] : 0;
            v = i < end ? room[i] : 0;
            if (u > 0 && v > 0) gap(u, v, -1);
            if (u > 0) gap(u, x, 1);
            if (v > 0) gap(x, v, 1);
            System.arraycopy(room, i, room, i + 1, end - i);
            room[i] = x;
            used[to]++;
            now[x] = to;  // viz: change
        }
        run(n);
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] cases = new int[n];
        for (int i = 0; i < n; i++) cases[i] = in.nextInt();
        int[][] entries = new int[q][3];
        for (int[] e : entries)
            for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long total : spreadTotals(cases, entries)) out.append(total).append('\n');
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
