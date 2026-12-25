import java.io.*;
import java.util.*;

public class Main {
    static int topOf(int[] root, int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    }

    static long[] cableCosts(int n, int[] a, int[] b, int[] c, int[][] days) {
        int m = c.length;
        int[] root = new int[n + 1], nxt = new int[n + 1], last = new int[n + 1], gap = new int[n + 1];
        for (int i = 0; i <= n; i++) root[i] = last[i] = i;
        long[] order = new long[m];
        for (int j = 0; j < m; j++) order[j] = (long) c[j] * 100000 + j;
        Arrays.sort(order);
        long tree = 0;
        for (long key : order) {
            int j = (int) (key % 100000);
            int x = topOf(root, a[j]), y = topOf(root, b[j]);
            if (x == y) continue;
            tree += c[j];
            nxt[last[x]] = y;
            gap[last[x]] = c[j];
            last[x] = last[y];
            root[y] = x;
        }
        int[] place = new int[n + 1], line = new int[n];
        int at = 0;
        for (int x = topOf(root, 1); x > 0; x = nxt[x]) {
            place[x] = at;
            line[at++] = gap[x];
        }
        int[][] table = new int[16][];
        table[0] = line;
        for (int level = 1, half = 1; 2 * half <= n; level++, half *= 2) {
            table[level] = new int[table[level - 1].length - half];
            for (int i = 0; i < table[level].length; i++) table[level][i] = Math.max(table[level - 1][i], table[level - 1][i + half]);
        }
        long[] answers = new long[days.length];
        for (int d = 0; d < days.length; d++) {
            int[] spots = new int[days[d].length];
            for (int i = 0; i < spots.length; i++) spots[i] = place[days[d][i]];
            Arrays.sort(spots);
            long saved = 0;
            for (int i = 1; i < spots.length; i++) {
                int left = spots[i - 1], right = spots[i];
                int level = 31 - Integer.numberOfLeadingZeros(right - left);
                int most = Math.max(table[level][left], table[level][right - (1 << level)]);
                saved += most;  // viz: pair
            }
            answers[d] = tree - saved;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] a = new int[m], b = new int[m], c = new int[m];
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
            c[j] = in.nextInt();
        }
        int[][] days = new int[q][];
        for (int d = 0; d < q; d++) {
            days[d] = new int[in.nextInt()];
            for (int i = 0; i < days[d].length; i++) days[d][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : cableCosts(n, a, b, c, days)) out.append(x).append('\n');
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
