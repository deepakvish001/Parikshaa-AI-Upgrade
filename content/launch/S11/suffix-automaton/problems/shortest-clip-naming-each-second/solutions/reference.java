import java.io.*;
import java.util.*;

public class Main {
    static int[] nx, lk, ln, ep, skp;
    static int states = 1;

    static void build(String s) {
        int n = s.length();
        nx = new int[(2 * n + 2) * 26];
        lk = new int[2 * n + 2];
        ln = new int[2 * n + 2];
        ep = new int[n + 1];
        lk[0] = -1;
        int last = 0;
        for (int e = 1; e <= n; e++) {
            int c = s.charAt(e - 1) - 'a', cur = states++, p = last;
            ln[cur] = ln[last] + 1;
            while (p >= 0 && nx[p * 26 + c] == 0) { nx[p * 26 + c] = cur; p = lk[p]; }
            if (p >= 0) {
                int q = nx[p * 26 + c];
                if (ln[p] + 1 == ln[q]) lk[cur] = q;
                else {
                    int cl = states++;
                    System.arraycopy(nx, q * 26, nx, cl * 26, 26);
                    ln[cl] = ln[p] + 1;
                    lk[cl] = lk[q];
                    while (p >= 0 && nx[p * 26 + c] == q) { nx[p * 26 + c] = cl; p = lk[p]; }
                    lk[q] = cl;
                    lk[cur] = cl;
                }
            }
            last = cur;
            ep[e] = cur;
        }
    }

    static int findFree(int x) {
        while (skp[x] != x) { skp[x] = skp[skp[x]]; x = skp[x]; }
        return x;
    }

    static int[] shortestClips(String s) {
        int n = s.length();
        build(s);
        boolean[] child = new boolean[states];
        for (int v = 1; v < states; v++) child[lk[v]] = true;
        int[] start = new int[n + 1], best = new int[n + 2];
        int[] head = new int[n + 1], more = new int[n + 1];
        for (int e = n; e >= 1; e--) {
            int v = ep[e];
            if (!child[v]) {
                int m = ln[lk[v]] + 1;
                start[e] = e - m + 1; // viz: unique
                more[e] = head[m];
                head[m] = e;
            }
        }
        Arrays.fill(best, n);
        skp = new int[n + 2];
        for (int i = 0; i <= n + 1; i++) skp[i] = i;
        for (int m = 1; m <= n; m++)
            for (int e = head[m]; e != 0; e = more[e])
                for (int i = findFree(e - m + 1); i <= e; i = findFree(i + 1)) {
                    best[i] = m;
                    skp[i] = i + 1;
                }
        int far = 1000000000;
        int[] firstEnd = new int[n + 2];
        Arrays.fill(firstEnd, far);
        for (int e = 1; e <= n; e++)
            if (start[e] > 0) firstEnd[start[e]] = Math.min(firstEnd[start[e]], e);
        int after = far;
        for (int i = n; i >= 1; i--) {
            best[i] = Math.min(best[i], after - i + 1);
            after = Math.min(after, firstEnd[i]);
        }
        int before = -far;
        for (int i = 1; i <= n; i++) {
            best[i] = Math.min(best[i], i - before + 1);
            if (start[i] > 0) before = Math.max(before, start[i]);
        }
        return Arrays.copyOfRange(best, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (int x : shortestClips(in.next())) out.append(x).append(' ');
        System.out.println(out);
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
