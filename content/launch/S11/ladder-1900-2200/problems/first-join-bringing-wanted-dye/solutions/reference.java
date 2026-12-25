import java.io.*;
import java.util.*;

public class Main {
    static int[][] table;

    static int highest(int from, int to) {
        int level = 31 - Integer.numberOfLeadingZeros(to - from);
        return Math.max(table[level][from], table[level][to - (1 << level)]);
    }

    static int root(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // dye[i] is for loom i (index 0 unused); joins holds {a, b}; questions holds {u, c}.
    static int[] firstJoin(int n, int[] dye, int[][] joins, int[][] questions) {
        final int never = 1000000000;
        int[] parent = new int[n + 1], tail = new int[n + 1], after = new int[n + 1], seam = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = tail[i] = i;
            seam[i] = never;
        }
        int t = 0;
        for (int[] join : joins) {
            t++;
            int a = root(parent, join[0]), b = root(parent, join[1]);
            if (a != b) {
                parent[b] = a;
                after[tail[a]] = b;
                seam[tail[a]] = t;  // viz: join
                tail[a] = tail[b];
            }
        }
        int[] place = new int[n + 1], line = new int[n];
        int used = 0;
        for (int r = 1; r <= n; r++) {
            if (parent[r] != r) continue;
            for (int w = r; w != 0; w = after[w]) {
                place[w] = used;
                line[used++] = w;
            }
        }
        int levels = 32 - Integer.numberOfLeadingZeros(n);
        table = new int[levels][n];
        for (int i = 0; i < n; i++) table[0][i] = seam[line[i]];
        for (int k = 1; k < levels; k++)
            for (int i = 0; i + (1 << k) <= n; i++)
                table[k][i] = Math.max(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
        int[] start = new int[n + 2], spots = new int[n];
        for (int i = 1; i <= n; i++) start[dye[i] + 1]++;
        for (int c = 1; c <= n + 1; c++) start[c] += start[c - 1];
        int[] fill = start.clone();
        for (int i = 0; i < n; i++) spots[fill[dye[line[i]]]++] = i;
        int[] out = new int[questions.length];
        for (int i = 0; i < questions.length; i++) {
            int here = place[questions[i][0]], c = questions[i][1];
            int k = start[c], end = start[c + 1];
            while (k < end) {
                int mid = (k + end) / 2;
                if (spots[mid] < here) k = mid + 1;
                else end = mid;
            }
            int best = never;
            if (k < start[c + 1]) best = spots[k] == here ? 0 : highest(here, spots[k]);
            if (k > start[c] && best != 0) best = Math.min(best, highest(spots[k - 1], here));
            out[i] = best < never ? best : -1;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] dye = new int[n + 1];
        for (int i = 1; i <= n; i++) dye[i] = in.nextInt();
        int[][] joins = new int[m][2], questions = new int[q][2];
        for (int[] p : joins) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        for (int[] p : questions) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : firstJoin(n, dye, joins, questions)) sb.append(x).append('\n');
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
