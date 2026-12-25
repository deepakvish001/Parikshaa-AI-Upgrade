import java.io.*;
import java.util.*;

public class Main {
    // Return the number of beads after 1, 2, ..., n layers.
    static long[] missingBeads(int k, String s) {
        int n = s.length(), states = 1, last = 0, cap = 2 * n + 2;
        int[] nxt = new int[cap * 26]; // state 0 is the empty string, 0 means "no transition"
        int[] link = new int[cap], len = new int[cap], kids = new int[cap], reads = new int[cap];
        link[0] = -1;
        long total = k;
        long[] out = new long[n];
        for (int i = 0; i < n; i++) {
            int x = s.charAt(i) - 'a', cur = states++, p = last, up = 0;
            len[cur] = i + 1;
            while (p != -1 && nxt[p * 26 + x] == 0) {
                nxt[p * 26 + x] = cur;
                reads[p]++;
                total += (long) kids[p] * (len[p] + 2);
                total -= p > 0 ? len[link[p]] + 2 : 1;
                p = link[p];
            }
            if (p != -1) {
                up = nxt[p * 26 + x];
                if (len[up] != len[p] + 1) {
                    int q = up;
                    up = states++;
                    System.arraycopy(nxt, q * 26, nxt, up * 26, 26);
                    reads[up] = reads[q];
                    link[up] = link[q];
                    len[up] = len[p] + 1;
                    kids[up] = 1;
                    link[q] = up;
                    while (p != -1 && nxt[p * 26 + x] == q) {
                        nxt[p * 26 + x] = up;
                        p = link[p];
                    }
                }
            }
            link[cur] = up;
            kids[up]++;
            total += (long) reads[up] * (len[up] + 2);
            last = cur;
            out[i] = total;  // viz: layer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int k = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long beads : missingBeads(k, in.next())) text.append(beads).append('\n');
        System.out.print(text);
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
