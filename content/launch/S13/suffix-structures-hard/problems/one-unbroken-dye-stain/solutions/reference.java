import java.io.*;
import java.util.*;

public class Main {
    static class Sam {
        // State 0 is the empty pattern. ends[i]: state of the prefix ending at i. order: states by length.
        int states = 1;
        int[] nxt, len, link, ends, order;

        Sam(String s) {
            int n = s.length(), last = 0;
            nxt = new int[(2 * n + 2) * 26];
            len = new int[2 * n + 2];
            link = new int[2 * n + 2];
            ends = new int[n];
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
            int[] start = new int[n + 2];
            for (int v = 0; v < states; v++) start[len[v] + 1]++;
            for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
            order = new int[states];
            for (int v = 0; v < states; v++) order[start[len[v]]++] = v;
        }
    }

    static int width = 1;
    static int[] tree;  // tree[width + p]: the gap from end p to the next end

    static void setGap(int p, int gap) {
        int i = p + width;
        tree[i] = gap;
        for (i /= 2; i > 0; i /= 2) {
            int best = Math.max(tree[2 * i], tree[2 * i + 1]);
            if (tree[i] == best) break;
            tree[i] = best;
        }
    }

    // Return the number of different tidy patterns.
    static long oneStain(String s) {
        int n = s.length();
        Sam a = new Sam(s);
        int m = a.states;
        int[] weight = new int[m], start = new int[m], heavy = new int[m];
        int[] line = new int[n], before = new int[n], after = new int[n];
        for (int v : a.ends) weight[v] = 1;
        int[] free = weight.clone();
        for (int i = m - 1; i > 0; i--) weight[a.link[a.order[i]]] += weight[a.order[i]];
        for (int i = 1; i < m; i++) {
            int v = a.order[i], up = a.link[v];
            start[v] = free[up];
            free[up] += weight[v];
            free[v] += start[v];
            if (heavy[up] == 0 || weight[v] > weight[heavy[up]]) heavy[up] = v;
        }
        for (int i = 0; i < n; i++) line[start[a.ends[i]]] = i;
        while (width < n) width *= 2;
        tree = new int[2 * width];
        long answer = 0;
        for (int i = 1; i < m; i++) {
            int top = a.order[i];
            if (a.link[top] != 0 && heavy[a.link[top]] == top) continue;
            int[] places = Arrays.copyOfRange(line, start[top], start[top] + weight[top]);
            Arrays.sort(places);
            int many = places.length;
            for (int k = 0; k < many; k++) {
                before[places[k]] = k > 0 ? places[k - 1] : -1;
                after[places[k]] = k + 1 < many ? places[k + 1] : -1;
                if (k + 1 < many) setGap(places[k], places[k + 1] - places[k]);
            }
            int v = top;
            while (v != 0) {
                int gap = tree[1];
                int shortest = Math.max(a.len[a.link[v]] + 1, gap);
                answer += Math.max(0, a.len[v] - shortest + 1);  // viz: state
                int down = heavy[v], stop = start[v] + weight[v];
                for (int k = start[v]; k < stop; k++) {
                    if (down != 0 && k == start[down]) k += weight[down];
                    if (k >= stop) break;
                    int p = line[k], l = before[p], r = after[p];
                    if (l >= 0) {
                        after[l] = r;
                        setGap(l, r >= 0 ? r - l : 0);
                    }
                    if (r >= 0) {
                        before[r] = l;
                        setGap(p, 0);
                    }
                }
                v = down;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        System.out.println(oneStain(in.next()));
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
