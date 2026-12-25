import java.io.*;
import java.util.*;

public class Main {
    static int[] xs, ys;

    static void addPoint(int[] hull, int from, int[] len, int node, int p, int side) {
        while (len[node] > 1) {
            int a = hull[from + len[node] - 2], b = hull[from + len[node] - 1];
            long turn = (long) (xs[b] - xs[a]) * (ys[p] - ys[a]) - (long) (ys[b] - ys[a]) * (xs[p] - xs[a]);
            if (side * turn < 0) break;
            len[node]--;
        }
        hull[from + len[node]++] = p;
    }
    // Return a string with one '1' (lit) or '0' (dark) for every '?' event.
    static String lampAnswers(char[] kind, int[] x, int[] y) {
        int n = kind.length;
        xs = x;
        ys = y;
        StringBuilder out = new StringBuilder();
        int[] end = new int[n];
        Arrays.fill(end, n);
        for (int i = 0; i < n; i++)
            if (kind[i] == '-') end[x[i] - 1] = i;
        int size = 1;
        while (size < n) size *= 2;
        List<Integer> lamps = new ArrayList<>();
        for (int i = 0; i < n; i++)
            if (kind[i] == '+') lamps.add(i);
        lamps.sort((a, b) -> x[a] != x[b] ? Integer.compare(x[a], x[b]) : Integer.compare(y[a], y[b]));
        int[] start = new int[2 * size + 1];
        for (int i : lamps) {
            for (int left = i + size, right = end[i] + size; left < right; left >>= 1, right >>= 1) {
                if ((left & 1) == 1) start[left++ + 1]++;
                if ((right & 1) == 1) start[--right + 1]++;
            }
        }
        for (int v = 1; v <= 2 * size; v++) start[v] += start[v - 1];
        int[] upper = new int[start[2 * size]], lower = new int[start[2 * size]];
        int[] upLen = new int[2 * size], lowLen = new int[2 * size];
        for (int i : lamps) {
            int left = i + size, right = end[i] + size;  // viz: lamp
            while (left < right) {
                if ((left & 1) == 1) {
                    addPoint(upper, start[left], upLen, left, i, 1);
                    addPoint(lower, start[left], lowLen, left, i, -1);
                    left++;
                }
                if ((right & 1) == 1) {
                    --right;
                    addPoint(upper, start[right], upLen, right, i, 1);
                    addPoint(lower, start[right], lowLen, right, i, -1);
                }
                left >>= 1;
                right >>= 1;
            }
        }
        for (int i = 0; i < n; i++) {
            if (kind[i] != '?') continue;
            long px = x[i], py = y[i], need = px * px + py * py;
            boolean lit = false;
            for (int node = i + size; node > 0 && !lit; node >>= 1) {
                int[] hull = py >= 0 ? upper : lower;
                int len = py >= 0 ? upLen[node] : lowLen[node];
                if (len == 0) continue;
                int from = start[node];
                long best;
                if (py == 0) {
                    best = Math.max(px * x[hull[from]], px * x[hull[from + len - 1]]);
                } else {
                    int lo = 0, hi = len - 1;
                    while (lo < hi) {
                        int mid = (lo + hi) / 2;
                        int a = hull[from + mid], b = hull[from + mid + 1];
                        if (px * (x[b] - x[a]) + py * (y[b] - y[a]) > 0) lo = mid + 1;
                        else hi = mid;
                    }
                    best = px * x[hull[from + lo]] + py * y[hull[from + lo]];
                }
                lit = 2 * best >= need;
            }
            out.append(lit ? '1' : '0');  // viz: ask
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] kind = new char[n];
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            kind[i] = in.next().charAt(0);
            x[i] = in.nextInt();
            if (kind[i] != '-') y[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (char c : lampAnswers(kind, x, y).toCharArray()) text.append(c == '1' ? "YES\n" : "NO\n");
        System.out.print(text);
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
