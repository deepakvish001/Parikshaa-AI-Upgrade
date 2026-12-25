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
            nxt = new int[(2 * n + 2) * 26];
            len = new int[2 * n + 2];
            link = new int[2 * n + 2];
            int[] ends = new int[n];
            link[0] = -1;
            for (int i = 0; i < n; i++) {
                int c = s.charAt(i) - 'a', cur = states++, p = last;
                len[cur] = i + 1;
                while (p >= 0 && nxt[p * 26 + c] == 0) {
                    nxt[p * 26 + c] = cur;
                    p = link[p];
                }
                if (p >= 0) {
                    int q = nxt[p * 26 + c];
                    if (len[q] == len[p] + 1) {
                        link[cur] = q;
                    } else {
                        int clone = states++;
                        len[clone] = len[p] + 1;
                        link[clone] = link[q];
                        System.arraycopy(nxt, q * 26, nxt, clone * 26, 26);
                        while (p >= 0 && nxt[p * 26 + c] == q) {
                            nxt[p * 26 + c] = clone;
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

    static int n, top2 = 1;
    static int[] line, tree;

    static void change(int from, int to, int by) {
        for (int k = from; k < to; k++)
            for (int i = line[k] + 1; i <= n; i += i & -i) tree[i] += by;
    }

    static int kth(int k) {
        int at = 0;
        for (int step = top2; step > 0; step /= 2) {
            if (at + step <= n && tree[at + step] < k) {
                at += step;
                k -= tree[at];
            }
        }
        return at;
    }

    // How many pairs, without the outer one, are at least `need` apart?
    static int innerPairs(int many, int need) {
        int lo = 1, hi = (many + 1) / 2;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (kth(many - mid + 1) - kth(mid) >= need) lo = mid;
            else hi = mid - 1;
        }
        return lo - 1;
    }

    // Return the number of different fair patterns.
    static long fairPatterns(String s) {
        n = s.length();
        Sam a = new Sam(s);
        int m = a.states;
        line = new int[n];
        tree = new int[n + 1];
        int[] heavy = new int[m], path = new int[m];
        for (int i = 0; i < n; i++) line[a.place[i]] = i;
        for (int v = 1; v < m; v++) {
            int up = a.link[v];
            if (heavy[up] == 0 || a.weight[v] > a.weight[heavy[up]]) heavy[up] = v;
        }
        while (top2 * 2 <= n) top2 *= 2;
        long answer = 0;
        for (int top = 1; top < m; top++) {
            if (a.weight[top] == 1 || (a.link[top] != 0 && heavy[a.link[top]] == top)) continue;
            int steps = 0;
            for (int v = top; v != 0; v = heavy[v]) path[steps++] = v;
            while (steps > 0) {
                int v = path[--steps], down = heavy[v], from = a.start[v], to = from + a.weight[v];
                if (down != 0) {
                    change(from, a.start[down], 1);
                    from = a.start[down] + a.weight[down];
                }
                change(from, to, 1);
                int many = a.weight[v];
                if (many == 1) continue;
                int low = a.len[a.link[v]], high = a.len[v], outer = kth(many) - kth(1);
                int spoiled = innerPairs(many, low) - innerPairs(many, high);
                answer += Math.max(0, Math.min(high, outer) - low) - spoiled;  // viz: state
            }
            change(a.start[top], a.start[top] + a.weight[top], -1);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        System.out.println(fairPatterns(in.next()));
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
