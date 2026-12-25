import java.io.*;
import java.util.*;

public class Main {
    static class Sam {
        // State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
        // in one common order; place[i] is the place of the prefix that ends at bead i.
        int states = 1;
        int[] nxt, len, link, weight, start, place;

        Sam(String s) {
            int n = s.length(), last = 0;
            nxt = new int[(2 * n + 2) * 28];
            len = new int[2 * n + 2];
            link = new int[2 * n + 2];
            int[] ends = new int[n];
            link[0] = -1;
            for (int i = 0; i < n; i++) {
                int c = s.charAt(i) - 'a', cur = states++, p = last;
                len[cur] = i + 1;
                while (p >= 0 && nxt[p * 28 + c] == 0) {
                    nxt[p * 28 + c] = cur;
                    p = link[p];
                }
                if (p >= 0) {
                    int q = nxt[p * 28 + c];
                    if (len[q] == len[p] + 1) {
                        link[cur] = q;
                    } else {
                        int clone = states++;
                        len[clone] = len[p] + 1;
                        link[clone] = link[q];
                        System.arraycopy(nxt, q * 28, nxt, clone * 28, 28);
                        while (p >= 0 && nxt[p * 28 + c] == q) {
                            nxt[p * 28 + c] = clone;
                            p = link[p];
                        }
                        link[q] = clone;
                        link[cur] = clone;
                    }
                }
                ends[i] = cur;
                last = cur;
            }
            int[] from = new int[n + 2], order = new int[states];
            for (int v = 0; v < states; v++) from[len[v] + 1]++;
            for (int i = 1; i <= n + 1; i++) from[i] += from[i - 1];
            for (int v = 0; v < states; v++) order[from[len[v]]++] = v;
            weight = new int[states];
            start = new int[states];
            place = new int[n];
            for (int v : ends) weight[v] = 1;
            int[] free = weight.clone();
            for (int i = states - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
            for (int i = 1; i < states; i++) {
                int v = order[i], up = link[v];
                start[v] = free[up];
                free[up] += weight[v];
                free[v] += start[v];
            }
            for (int i = 0; i < n; i++) place[i] = start[ends[i]];
        }
    }

    // gap[p]: length of the common ending of the prefixes at positions p - 1 and p.
    static int[] gaps(Sam a, int n) {
        int[] gap = new int[n];
        for (int v = 1; v < a.states; v++) if (a.start[v] != a.start[a.link[v]]) gap[a.start[v]] = a.len[a.link[v]];
        return gap;
    }

    // Return the largest |X| + |Y|.
    static int longestRod(String s, String t, int g) {
        int n = s.length(), m = t.length(), total = n + m + 2;
        Sam one = new Sam("|" + s + "{" + t);
        Sam two = new Sam(new StringBuilder(s + "{" + t + "|").reverse().toString());
        int[] gap = gaps(one, total);
        boolean[] first = new boolean[total];  // does this position of the second order belong to s?
        int[] at = new int[total];             // the second position of the point at each first position
        Arrays.fill(at, -1);
        for (int i = 0; i <= n; i++) {
            at[one.place[i]] = two.place[total - 1 - i];
            first[two.place[total - 1 - i]] = true;
        }
        for (int j = 0; j <= m - g; j++) at[one.place[n + 1 + j]] = two.place[m - g - j];
        int[] points = new int[total], depth = new int[total];  // depth[p]: common ending of points p - 1 and p
        int size = 0;
        for (int p = 0, low = total; p < total; p++) {
            low = Math.min(low, gap[p]);
            if (at[p] < 0) continue;
            points[size] = at[p];
            depth[size++] = low;
            low = total;
        }
        int[][] table = new int[18][];  // range minimum over the second order
        table[0] = gaps(two, total);
        for (int k = 1; 1 << k <= total; k++) {
            int w = 1 << (k - 1);
            table[k] = new int[total - 2 * w + 1];
            for (int i = 0; i < table[k].length; i++) table[k][i] = Math.min(table[k - 1][i], table[k - 1][i + w]);
        }
        int[] left = new int[size], right = new int[size], stack = new int[size];
        int high = 0;  // tree of the cuts, the smallest depth on top
        for (int p = 1; p < size; p++) {
            while (high > 0 && depth[stack[high - 1]] > depth[p]) left[p] = stack[--high];
            if (high > 0) right[stack[high - 1]] = p;
            stack[high++] = p;
        }
        int[] before = new int[total], after = new int[total], common = new int[total];
        int best = 0;
        ArrayDeque<int[]> jobs = new ArrayDeque<>();
        jobs.push(new int[] {0, size, stack[0]});
        while (!jobs.isEmpty()) {
            int[] job = jobs.pop();
            int lo = job[0], hi = job[1], p = job[2], last = -1;
            int[] list = Arrays.copyOfRange(points, lo, hi);
            Arrays.sort(list);
            for (int b : list) {
                before[b] = last;
                if (last >= 0) {
                    after[last] = b;
                    int k = 31 - Integer.numberOfLeadingZeros(b - last);
                    common[b] = Math.min(table[k][last + 1], table[k][b + 1 - (1 << k)]);
                }
                last = b;
            }
            after[last] = -1;
            while (p != 0) {
                boolean small = p - lo <= hi - p;
                int x = small ? lo : p, y = small ? p : hi, d = depth[p];
                int inner = small ? left[p] : right[p], outer = small ? right[p] : left[p];
                if (small) lo = p;
                else hi = p;
                for (int i = x; i < y; i++) {
                    int r = points[i], a = before[r], b = after[r];
                    if (a >= 0) {
                        after[a] = b;
                        if (first[a] != first[r]) best = Math.max(best, d + common[r]);
                    }
                    if (b >= 0) {
                        before[b] = a;
                        if (first[b] != first[r]) best = Math.max(best, d + common[b]);
                        common[b] = Math.min(common[b], common[r]);
                    }
                }
                if (inner != 0) jobs.push(new int[] {x, y, inner});
                p = outer;  // viz: cut
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next(), t = in.next();
        System.out.println(longestRod(s, t, in.nextInt()));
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
