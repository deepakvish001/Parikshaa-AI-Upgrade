import java.io.*;
import java.util.*;

public class Main {
    static void add(int[] t, int i, int v) {
        for (; i < t.length; i += i & -i) t[i] += v;
    }

    static int total(int[] t, int i) {
        int s = 0;
        for (; i > 0; i -= i & -i) s += t[i];
        return s;
    }

    // section i has strength a[i - 1]; question j looks at sections ls[j]..rs[j] with force ws[j].
    static int[] deadStretches(int[] a, int[] ls, int[] rs, int[] ws) {
        int n = a.length, q = ls.length, m = 0;
        for (int i = 1; i < n; i++)
            if (a[i - 1] > a[i]) m++;
        long[] on = new long[m], off = new long[m], order = new long[q];
        for (int i = 1, k = 0; i < n; i++) {
            if (a[i - 1] > a[i]) {
                on[k] = a[i] * 100000L + i;
                off[k++] = a[i - 1] * 100000L + i;
            }
        }
        for (int j = 0; j < q; j++) order[j] = ws[j] * 100000L + j;
        Arrays.sort(on);
        Arrays.sort(off);
        Arrays.sort(order);
        int[] tree = new int[n + 1], answer = new int[q];
        int x = 0, y = 0;
        for (long key : order) {
            int j = (int) (key % 100000L);
            int w = ws[j], l = ls[j], r = rs[j];
            while (x < m && on[x] / 100000L < w) {
                add(tree, (int) (on[x] % 100000L) + 1, 1);  // viz: on
                x++;
            }
            while (y < m && off[y] / 100000L < w) {
                add(tree, (int) (off[y] % 100000L) + 1, -1);  // viz: off
                y++;
            }
            answer[j] = (a[l - 1] < w ? 1 : 0) + total(tree, r) - total(tree, l);  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], ls = new int[q], rs = new int[q], ws = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            ls[i] = in.nextInt();
            rs[i] = in.nextInt();
            ws[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : deadStretches(a, ls, rs, ws)) sb.append(x).append('\n');
        System.out.print(sb);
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
