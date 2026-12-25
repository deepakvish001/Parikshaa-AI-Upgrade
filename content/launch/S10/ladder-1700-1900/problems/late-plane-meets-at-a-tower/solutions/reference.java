import java.io.*;
import java.util.*;

public class Main {
    static int[][] up = new int[17][];
    static int[] tail, loopId, pos, entry, size;
    
    static int jump(int x, long k) {
        if (k > tail[x]) k = tail[x] + (k - tail[x]) % size[loopId[x]];
        for (int level = 0; k > 0; level++, k >>= 1)
            if ((k & 1) == 1) x = up[level][x];
        return x;
    }
    // nxt[i] is the tower after i (nxt[0] is unused). Question i is (a[i], b[i], w[i]).
    static long[] meetingMinutes(int n, int[] nxt, int[] a, int[] b, int[] w) {
        up[0] = nxt;
        for (int l = 1; l < 17; l++) {
            up[l] = new int[n + 1];
            for (int i = 1; i <= n; i++) up[l][i] = up[l - 1][up[l - 1][i]];
        }
        tail = new int[n + 1];
        loopId = new int[n + 1];
        pos = new int[n + 1];
        entry = new int[n + 1];
        size = new int[n + 2];
        int[] state = new int[n + 1], path = new int[n + 1];
        int loops = 0;
        for (int start = 1; start <= n; start++) {
            int len = 0, x = start;
            while (state[x] == 0) {
                state[x] = 1;
                path[len++] = x;
                x = nxt[x];
            }
            if (state[x] == 1) {
                int from = 0;
                while (path[from] != x) from++;
                loops++;
                for (int i = from; i < len; i++) {
                    int v = path[i];
                    loopId[v] = loops;
                    pos[v] = i - from;
                    entry[v] = v;
                    state[v] = 2;
                }
                size[loops] = len - from;
                len = from;
            }
            for (int i = len - 1; i >= 0; i--) {
                int v = path[i], y = nxt[v];
                tail[v] = tail[y] + 1;
                loopId[v] = loopId[y];
                entry[v] = entry[y];
                state[v] = 2;
            }
        }
        long[] answers = new long[a.length];
        for (int k = 0; k < a.length; k++) {
            int s = a[k], e = b[k];
            long first = -1;
            if (loopId[s] == loopId[e]) {
                if (tail[e] > 0) {
                    if (tail[s] >= tail[e] && jump(s, tail[s] - tail[e]) == e) first = tail[s] - tail[e];
                } else {
                    int len = size[loopId[s]];
                    first = tail[s] + (pos[e] - pos[entry[s]] + len) % len;
                }
            }
            if (first < 0 || first > w[k]) {
                first = -1;
                int x = jump(s, w[k]), y = e;
                if (loopId[x] == loopId[y] && jump(x, n) == jump(y, n)) {
                    long t = w[k];
                    if (x != y) {
                        for (int l = 15; l >= 0; l--)
                            if (up[l][x] != up[l][y]) {
                                x = up[l][x];
                                y = up[l][y];
                                t += 1 << l;
                            }
                        t++;
                    }
                    first = t;
                }
            }
            answers[k] = first;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int[] a = new int[q], b = new int[q], w = new int[q];
        for (int i = 0; i < q; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : meetingMinutes(n, nxt, a, b, w)) out.append(x).append('\n');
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
