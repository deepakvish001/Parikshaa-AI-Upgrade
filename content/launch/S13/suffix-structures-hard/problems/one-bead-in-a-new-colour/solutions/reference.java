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

    // Return {bead, variety}, the bead counted from 1.
    static long[] bestBead(String s) {
        int n = s.length();
        Sam sam = new Sam(s);
        int m = sam.states;
        int[] first = new int[m], last = new int[m];
        Arrays.fill(first, n);
        Arrays.fill(last, -1);
        for (int i = 0; i < n; i++) first[sam.ends[i]] = last[sam.ends[i]] = i;
        long[] opens = new long[n + 2], closes = new long[n + 2];
        long distinct = 0;
        for (int i = m - 1; i > 0; i--) {
            int v = sam.order[i], up = sam.link[v], a = first[v], b = last[v], size = sam.len[v];
            distinct += size - sam.len[up];
            int small = Math.max(sam.len[up], b - a);
            if (small < size) {
                // lengths small + 1 .. size are lost for the beads b - l + 1 .. a
                opens[b - size + 1]++;
                opens[b - small + 1]--;
                closes[a + 1] += size - small;
            }
            first[up] = Math.min(first[up], a);
            last[up] = Math.max(last[up], b);
        }
        long bead = 0, variety = 0, opened = 0, lost = 0;
        for (int i = 0; i < n; i++) {
            opened += opens[i];
            lost += opened - closes[i];
            long total = distinct - lost + (long) (i + 1) * (n - i);  // viz: paint
            if (total > variety) {
                bead = i + 1;
                variety = total;
            }
        }
        return new long[] {bead, variety};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        long[] answer = bestBead(in.next());
        System.out.println(answer[0] + " " + answer[1]);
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
