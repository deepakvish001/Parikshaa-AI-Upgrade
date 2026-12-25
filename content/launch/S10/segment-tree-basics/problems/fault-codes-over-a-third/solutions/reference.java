import java.io.*;
import java.util.*;

public class Main {
    static int[] a1, x1, b1, y1;
    static int a, x, b, y;
    static long[] keys;
    static int[] fen;

    static void take(int c, int k) {
        if (k == 0) return;
        if (x > 0 && c == a) x += k;
        else if (y > 0 && c == b) y += k;
        else if (x == 0) { a = c; x = k; }
        else if (y == 0) { b = c; y = k; }
        else {
            int d = Math.min(Math.min(x, y), k);
            x -= d;
            y -= d;
            k -= d;
            if (k > 0) {
                if (x == 0) { a = c; x = k; }
                else { b = c; y = k; }
            }
        }
    }

    static void takeNode(int node) {
        take(a1[node], x1[node]);
        take(b1[node], y1[node]);
    }

    static void pull(int node) {
        int left = 2 * node;
        a = a1[left];
        x = x1[left];
        b = b1[left];
        y = y1[left];
        takeNode(left + 1);
        a1[node] = a;
        x1[node] = x;
        b1[node] = b;
        y1[node] = y;
    }

    static int place(long key) {
        int lo = 0, hi = keys.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (keys[mid] < key) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static void change(long key, int d) {
        for (int i = place(key) + 1; i < fen.length; i += i & -i) fen[i] += d;
    }

    static int upto(int i) {
        int total = 0;
        for (; i > 0; i &= i - 1) total += fen[i];
        return total;
    }

    // events[j] = {1, i, x} meter i shows x, {2, l, r} question. One sorted list per question.
    static List<List<Integer>> commonCodes(int[] code, int[][] events) {
        int n = code.length;
        long wide = n + 1;
        int[] now = code.clone();
        long[] all = new long[n + events.length];
        int m = 0;
        for (int i = 0; i < n; i++) all[m++] = code[i] * wide + i + 1;
        for (int[] e : events)
            if (e[0] == 1) all[m++] = e[2] * wide + e[1];
        Arrays.sort(all, 0, m);
        int u = 0;
        for (int i = 0; i < m; i++)
            if (u == 0 || all[i] != all[u - 1]) all[u++] = all[i];
        keys = Arrays.copyOf(all, u);
        fen = new int[u + 1];
        int size = 1;
        while (size < n) size *= 2;
        a1 = new int[2 * size];
        x1 = new int[2 * size];
        b1 = new int[2 * size];
        y1 = new int[2 * size];
        for (int i = 0; i < n; i++) {
            a1[size + i] = code[i];
            x1[size + i] = 1;
            change(code[i] * wide + i + 1, 1);
        }
        for (int node = size - 1; node > 0; node--) pull(node);
        List<List<Integer>> answers = new ArrayList<>();
        for (int[] e : events) {
            int l = e[1], r = e[2];
            if (e[0] == 1) {
                change(now[l - 1] * wide + l, -1);
                change(r * wide + l, 1);
                now[l - 1] = r;
                a1[size + l - 1] = r;
                for (int node = (size + l - 1) / 2; node > 0; node /= 2) pull(node);
                continue;
            }
            a = 0;
            x = 0;
            b = 0;
            y = 0;
            for (int lo = l - 1 + size, hi = r + size; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) takeNode(lo++);  // viz: join
                if ((hi & 1) == 1) takeNode(--hi);  // viz: joinr
            }
            List<Integer> found = new ArrayList<>();
            int[][] pairs = {{a, x}, {b, y}};
            for (int[] p : pairs) {
                if (p[1] == 0) continue;
                int times = upto(place(p[0] * wide + r + 1)) - upto(place(p[0] * wide + l));
                if (3 * times > r - l + 1) found.add(p[0]);
            }
            Collections.sort(found);
            answers.add(found);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] code = new int[n];
        for (int i = 0; i < n; i++) code[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (List<Integer> found : commonCodes(code, events)) {
            if (found.isEmpty()) out.append(-1);
            for (int i = 0; i < found.size(); i++) out.append(i > 0 ? " " : "").append(found.get(i));
            out.append('\n');
        }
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
