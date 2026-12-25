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

    // Return the number of patterns with a calm and a stressed occurrence.
    static long twoFaced(String s, int[] w, long limit) {
        int n = s.length();
        int[] calm = new int[n];
        long total = 0;
        int start = 0;
        for (int end = 0; end < n; end++) {
            total += w[end];
            while (total > limit) total -= w[start++];
            calm[end] = end - start + 1;  // viz: calm
        }
        Sam a = new Sam(s);
        int[] low = new int[a.states], high = new int[a.states];
        Arrays.fill(low, n + 1);
        Arrays.fill(high, -1);
        for (int end = 0; end < n; end++) low[a.ends[end]] = high[a.ends[end]] = calm[end];
        long answer = 0;
        for (int i = a.states - 1; i > 0; i--) {
            int v = a.order[i], up = a.link[v];
            answer += Math.max(0, Math.min(a.len[v], high[v]) - Math.max(a.len[up], low[v]));
            low[up] = Math.min(low[up], low[v]);
            high[up] = Math.max(high[up], high[v]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong();
        String s = in.next();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(twoFaced(s, w, limit));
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
