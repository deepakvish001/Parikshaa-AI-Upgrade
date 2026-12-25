import java.io.*;
import java.util.*;

public class Main {
    // links has {t, u, v} for each day. Return the number of twin pairs after each day.
    static long[] linkedPairs(int n, int[][] links) {
        int[][] label = new int[2][n + 1];
        int[][] next = new int[2][n + 1];
        int[][] tail = new int[2][n + 1];
        int[][] size = new int[2][n + 1];
        for (int s = 0; s < 2; s++)
            for (int v = 0; v <= n; v++) {
                label[s][v] = v;
                tail[s][v] = v;
                size[s][v] = 1;
            }
        long base = n + 1, total = 0;
        HashMap<Long, Integer> same = new HashMap<>(1 << 20);
        for (int v = 1; v <= n; v++) same.put(v * base + v, 1);
        long[] out = new long[links.length];
        for (int i = 0; i < links.length; i++) {
            int side = links[i][0] - 1;
            int a = label[side][links[i][1]], b = label[side][links[i][2]];
            if (a != b) {
                if (size[side][a] < size[side][b]) {
                    int t = a;
                    a = b;
                    b = t;
                }
                for (int x = b; x != 0; x = next[side][x]) {
                    long old = label[0][x] * base + label[1][x];
                    int left = same.get(old) - 1;
                    same.put(old, left);
                    total -= left;
                    label[side][x] = a;
                    long key = label[0][x] * base + label[1][x];
                    int have = same.getOrDefault(key, 0);
                    total += have;
                    same.put(key, have + 1);
                }
                next[side][tail[side][a]] = b;
                tail[side][a] = tail[side][b];
                size[side][a] += size[side][b];
            }
            out[i] = total;  // viz: day
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] links = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) links[i][j] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long pairs : linkedPairs(n, links)) text.append(pairs).append('\n');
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
