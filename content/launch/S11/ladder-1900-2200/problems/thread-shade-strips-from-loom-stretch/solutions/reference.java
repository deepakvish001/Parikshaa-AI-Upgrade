import java.io.*;
import java.util.*;

public class Main {
    // a[1..n] are the colour sets, queries holds {l, r}. Return one count a query.
    static int[] shadeCounts(int n, int[] a, int[][] queries) {
        int q = queries.length;
        int[] head = new int[n + 1], next = new int[q + 1];
        for (int k = 0; k < q; k++) {
            int r = queries[k][1];
            next[k + 1] = head[r];
            head[r] = k + 1;
        }
        int[] best = new int[1 << 20], tree = new int[n + 1], answer = new int[q];
        int[] shade = new int[32], start = new int[32], newShade = new int[32], newStart = new int[32];
        int size = 0, shades = 0;
        for (int r = 1; r <= n; r++) {
            int m = 1;
            newShade[0] = a[r];
            newStart[0] = r;
            for (int j = 0; j < size; j++) {
                int mix = shade[j] | a[r];
                if (mix != newShade[m - 1]) {
                    newShade[m] = mix;
                    newStart[m++] = start[j];
                }
            }
            int[] t = shade;
            shade = newShade;
            newShade = t;
            t = start;
            start = newStart;
            newStart = t;
            size = m;
            for (int j = 0; j < size; j++) {
                int old = best[shade[j]];
                if (start[j] <= old) continue;
                best[shade[j]] = start[j];
                if (old > 0) {
                    for (int i = old; i <= n; i += i & -i) tree[i]--;
                } else {
                    shades++;
                }
                for (int i = start[j]; i <= n; i += i & -i) tree[i]++;
            }
            for (int e = head[r]; e > 0; e = next[e]) {  // viz: end
                int total = shades;
                for (int i = queries[e - 1][0] - 1; i > 0; i &= i - 1) total -= tree[i];
                answer[e - 1] = total;  // viz: ask
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : shadeCounts(n, a, queries)) out.append(x).append('\n');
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
