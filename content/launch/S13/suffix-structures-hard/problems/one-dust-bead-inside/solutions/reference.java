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

    // Events sit in linked lists, one list for each position of the first order.
    static class Events {
        int used = 0;
        int[] head, next, lo, hi, design, sign;

        Events(int n, int most) {
            head = new int[n + 1];
            Arrays.fill(head, -1);
            next = new int[most];
            lo = new int[most];
            hi = new int[most];
            design = new int[most];
            sign = new int[most];
        }

        void add(int x, int from, int to, int k, int by) {
            next[used] = head[x];
            lo[used] = from;
            hi[used] = to;
            design[used] = k;
            sign[used] = by;
            head[x] = used++;
        }

        // Move over the first order and count the points of the second order in lo .. hi - 1 for every event.
        void sweep(int[] points, int[] answer) {
            int n = points.length;
            int[] tree = new int[n + 1];
            for (int x = 0; x <= n; x++) {
                for (int e = head[x]; e >= 0; e = next[e]) {
                    int inside = 0;
                    for (int i = hi[e]; i > 0; i &= i - 1) inside += tree[i];
                    for (int i = lo[e]; i > 0; i &= i - 1) inside -= tree[i];
                    answer[design[e]] += sign[e] * inside;
                }
                if (x < n && points[x] >= 0) for (int i = points[x] + 1; i <= n; i += i & -i) tree[i]++;
            }
        }
    }

    // Return the number of places with a dusty copy for each design.
    static int[] dustPlaces(String s, String[] designs) {
        int n = s.length(), total = 0;
        Sam a = new Sam(s), b = new Sam(new StringBuilder(s).reverse().toString());
        // Point e: a prefix ends before bead e, and a suffix starts at bead e (touch) or at bead e + 1 (gap).
        int[] touch = new int[n], gap = new int[n], answer = new int[designs.length];
        Arrays.fill(touch, -1);
        Arrays.fill(gap, -1);
        for (int e = 1; e < n; e++) {
            touch[a.place[e - 1]] = b.place[n - 1 - e];
            if (e + 1 < n) gap[a.place[e - 1]] = b.place[n - 2 - e];
        }
        for (String p : designs) total += p.length();
        Events one = new Events(n, 2 * total), two = new Events(n, 2 * total);
        for (int k = 0; k < designs.length; k++) {
            String p = designs[k];
            int many = p.length();
            int[] front = new int[many + 1], back = new int[many + 1];  // states of the prefixes and suffixes of p
            for (int j = 1; j <= many; j++) {
                front[j] = a.nxt[front[j - 1] * 26 + p.charAt(j - 1) - 'a'];
                if (front[j] == 0) break;
            }
            for (int j = 1; j <= many; j++) {
                back[j] = b.nxt[back[j - 1] * 26 + p.charAt(many - j) - 'a'];
                if (back[j] == 0) break;
            }
            for (int j = 1; j < many; j++) {
                int u = front[j], w = back[many - j];
                if (u == 0 || w == 0) continue;
                int lo = b.start[w], hi = lo + b.weight[w];
                one.add(a.start[u], lo, hi, k, -1);  // viz: split
                one.add(a.start[u] + a.weight[u], lo, hi, k, 1);
                u = front[j + 1];
                if (j + 1 < many && u != 0) {
                    two.add(a.start[u], lo, hi, k, 1);
                    two.add(a.start[u] + a.weight[u], lo, hi, k, -1);
                }
            }
        }
        one.sweep(gap, answer);
        two.sweep(touch, answer);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int q = in.nextInt();
        String[] designs = new String[q];
        for (int i = 0; i < q; i++) designs[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : dustPlaces(s, designs)) out.append(x).append('\n');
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
