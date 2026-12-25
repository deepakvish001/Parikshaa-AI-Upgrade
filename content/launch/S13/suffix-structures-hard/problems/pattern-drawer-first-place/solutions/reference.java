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

    static void add(int[] tree, int at, int delta) {
        for (; at < tree.length; at += at & -at) tree[at] += delta;
    }

    // Return the first place of each requested card, or -1.
    static int[] findCards(String s, int[] lengths, int[] ks) {
        int n = s.length();
        Sam a = new Sam(new StringBuilder(s).reverse().toString());
        int m = a.states;
        int[] first = new int[m];
        Arrays.fill(first, n);
        for (int j = 0; j < n; j++) first[a.ends[j]] = n - 1 - j;
        for (int i = m - 1; i > 0; i--) {
            int v = a.order[i], up = a.link[v];
            first[up] = Math.min(first[up], first[v]);
        }
        int[] bucket = new int[26], after = new int[m];
        Arrays.fill(bucket, -1);
        for (int v = 1; v < m; v++) {
            int c = s.charAt(first[v] + a.len[a.link[v]]) - 'a';
            after[v] = bucket[c];
            bucket[c] = v;
        }
        int[] head = new int[m], sib = new int[m];  // children, the largest letter first
        Arrays.fill(head, -1);
        for (int c = 0; c < 26; c++) {
            for (int v = bucket[c]; v != -1; v = after[v]) {
                sib[v] = head[a.link[v]];
                head[a.link[v]] = v;
            }
        }
        int[] place = new int[m], pre = new int[m], stack = new int[m + 1];
        int seen = 0, height = 1;
        while (height > 0) {
            int v = stack[--height];
            place[v] = seen;
            pre[seen++] = v;
            for (int c = head[v]; c != -1; c = sib[c]) stack[height++] = c;
        }
        int[] asked = new int[n + 1], next = new int[ks.length];
        Arrays.fill(asked, -1);
        for (int i = 0; i < ks.length; i++) {
            next[i] = asked[lengths[i]];
            asked[lengths[i]] = i;
        }
        int[] tree = new int[m + 1];
        int top = Integer.highestOneBit(m);
        int[] answer = new int[ks.length];
        Arrays.fill(answer, -1);
        int cards = 0, done = 0;
        for (int size = 1; size <= n; size++) {
            while (done < m && a.len[a.order[done]] == size - 1) {
                int v = a.order[done++];
                if (v != 0) {
                    add(tree, place[v] + 1, -1);
                    cards--;
                }
                for (int c = head[v]; c != -1; c = sib[c]) {
                    add(tree, place[c] + 1, 1);
                    cards++;
                }
            }
            for (int i = asked[size]; i != -1; i = next[i]) {
                int k = ks[i], at = 0;
                if (k > cards) continue;
                for (int step = top; step > 0; step >>= 1) {
                    if (at + step <= m && tree[at + step] < k) {
                        at += step;
                        k -= tree[at];
                    }
                }
                answer[i] = first[pre[at]] + 1;  // viz: card
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String s = in.next();
        int[] lengths = new int[q], ks = new int[q];
        for (int i = 0; i < q; i++) {
            lengths[i] = in.nextInt();
            ks[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : findCards(s, lengths, ks)) out.append(x).append('\n');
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
