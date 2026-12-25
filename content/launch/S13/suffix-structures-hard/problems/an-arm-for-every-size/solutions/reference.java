import java.io.*;
import java.util.*;

public class Main {
    // reach[i]: length of the longest piece of s that fits at position i of t.
    // Both strings are read backwards, so a piece that starts at i ends there.
    static int[] longestPieces(String s, String t) {
        int cap = 2 * s.length() + 2, states = 1, last = 0;
        int[] nxt = new int[cap * 26]; // 0 means "no transition"
        int[] link = new int[cap], len = new int[cap];
        link[0] = -1;
        for (int i = s.length() - 1; i >= 0; i--) {
            int x = s.charAt(i) - 'a', cur = states++, p = last;
            len[cur] = len[last] + 1;
            while (p != -1 && nxt[p * 26 + x] == 0) {
                nxt[p * 26 + x] = cur;
                p = link[p];
            }
            if (p != -1) {
                int q = nxt[p * 26 + x];
                if (len[q] == len[p] + 1) {
                    link[cur] = q;
                } else {
                    int clone = states++;
                    System.arraycopy(nxt, q * 26, nxt, clone * 26, 26);
                    len[clone] = len[p] + 1;
                    link[clone] = link[q];
                    link[q] = clone;
                    link[cur] = clone;
                    while (p != -1 && nxt[p * 26 + x] == q) {
                        nxt[p * 26 + x] = clone;
                        p = link[p];
                    }
                }
            }
            last = cur;
        }
        int[] reach = new int[t.length()];
        int state = 0, have = 0;
        for (int i = t.length() - 1; i >= 0; i--) {
            int x = t.charAt(i) - 'a';
            while (state != 0 && nxt[state * 26 + x] == 0) {
                state = link[state];
                have = len[state];
            }
            if (nxt[state * 26 + x] != 0) {
                state = nxt[state * 26 + x];
                have++;
            }
            reach[i] = have;
        }
        return reach;
    }

    // Return the smallest number of pieces for the sizes 1, 2, ..., |t|.
    static int[] armPlan(String s, String t) {
        int m = t.length();
        int[] reach = longestPieces(s, t);
        int[] answer = new int[m];
        int[] first = new int[m + 1], after = new int[m]; // lists of positions by their longest piece
        Arrays.fill(first, -1);
        for (int i = 0; i < m; i++) {
            if (reach[i] == 0) {
                Arrays.fill(answer, -1);
                return answer;
            }
            after[i] = first[reach[i]];
            first[reach[i]] = i;
        }
        int[] up = new int[m + 1], jumps = new int[m + 1];
        for (int i = 0; i <= m; i++) up[i] = i;
        for (int size = 1; size <= m; size++) {
            for (int i = first[size - 1]; i != -1; i = after[i]) {
                up[i] = i + size - 1;
                jumps[i] = 1;
            }
            int at = 0, used = 0;
            while (true) {
                while (up[at] != at) {
                    int p = up[at];
                    jumps[at] += jumps[p];
                    up[at] = up[p];
                    used += jumps[at];
                    at = up[at];
                }
                if (at == m) break;
                used++;
                at += size;  // viz: jump
            }
            answer[size - 1] = used;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next(), t = in.next();
        StringBuilder text = new StringBuilder();
        for (int x : armPlan(s, t)) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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
