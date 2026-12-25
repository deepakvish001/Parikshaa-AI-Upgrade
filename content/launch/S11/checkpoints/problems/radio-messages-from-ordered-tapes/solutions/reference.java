import java.io.*;
import java.util.*;

public class Main {
    // tapes are given in order. Return the number of different messages modulo 1000000007.
    static long countMessages(String[] tapes) {
        final long MOD = 1000000007L;
        int longest = 0;
        for (String s : tapes) longest = Math.max(longest, s.length());
        int cap = 2 * longest + 2;
        int[][] go = new int[cap][26];
        int[] link = new int[cap], len = new int[cap], order = new int[cap], cnt = new int[longest + 2];
        long[] ways = new long[cap], first = new long[26];
        long total = 0;
        for (int i = tapes.length - 1; i >= 0; i--) {
            String tape = tapes[i];
            int states = 1, last = 0;
            Arrays.fill(go[0], 0);
            link[0] = -1;
            len[0] = 0;
            for (int at = 0; at < tape.length(); at++) {
                int c = tape.charAt(at) - 'a', cur = states++;
                Arrays.fill(go[cur], 0);
                len[cur] = len[last] + 1;
                link[cur] = 0;
                int p = last;
                while (p >= 0 && go[p][c] == 0) {
                    go[p][c] = cur;
                    p = link[p];
                }
                if (p >= 0) {
                    int q = go[p][c];
                    if (len[q] == len[p] + 1) {
                        link[cur] = q;
                    } else {
                        int clone = states++;
                        System.arraycopy(go[q], 0, go[clone], 0, 26);
                        len[clone] = len[p] + 1;
                        link[clone] = link[q];
                        while (p >= 0 && go[p][c] == q) {
                            go[p][c] = clone;
                            p = link[p];
                        }
                        link[q] = clone;
                        link[cur] = clone;
                    }
                }
                last = cur;
            }
            int n = tape.length();
            Arrays.fill(cnt, 0, n + 1, 0);
            for (int v = 0; v < states; v++) cnt[len[v]]++;
            for (int s = n - 1; s >= 0; s--) cnt[s] += cnt[s + 1];
            for (int v = 0; v < states; v++) order[--cnt[len[v]]] = v;
            for (int at = 0; at < states; at++) {
                int v = order[at];
                long value = 1 + total;
                for (int c = 0; c < 26; c++)
                    if (go[v][c] != 0) value += ways[go[v][c]] - first[c];
                ways[v] = ((value % MOD) + MOD) % MOD;  // viz: state
            }
            for (int c = 0; c < 26; c++)
                if (go[0][c] != 0) {
                    total = (total + ways[go[0][c]] - first[c] + MOD) % MOD;
                    first[c] = ways[go[0][c]];
                }
        }
        return (total + 1) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String[] tapes = new String[k];
        for (int i = 0; i < k; i++) tapes[i] = in.next();
        System.out.println(countMessages(tapes));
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
