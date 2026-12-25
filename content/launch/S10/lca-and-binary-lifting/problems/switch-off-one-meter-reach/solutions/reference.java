import java.io.*;
import java.util.*;

public class Main {
    static int[] depth, place, nodeAt;
    static int[][] low;

    static int distance(int a, int b) {
        if (a == b) return 0;
        int x = place[a], y = place[b];
        if (x > y) { int t = x; x = y; y = t; }
        int k = 31 - Integer.numberOfLeadingZeros(y - x);
        int top = nodeAt[Math.min(low[k][x + 1], low[k][y - (1 << k) + 1])];
        return depth[a] + depth[b] - 2 * depth[top];
    }

    static int[] join(int[] one, int[] two) {
        int[] best = one[0] >= two[0] ? one : two;
        for (int i = 1; i <= 2; i++)
            for (int j = 1; j <= 2; j++) {
                int d = distance(one[i], two[j]);
                if (d > best[0]) best = new int[] {d, one[i], two[j]};
            }
        return best;
    }

    static int[][][] table;

    static int[] block(int l, int r) {
        int k = 31 - Integer.numberOfLeadingZeros(r - l + 1);
        return join(table[k][l - 1], table[k][r - (1 << k)]);
    }

    static int without(int l, int r, int off) {
        if (off == l) return block(off + 1, r)[0];
        if (off == r) return block(l, off - 1)[0];
        return join(block(l, off - 1), block(off + 1, r))[0];
    }

    // tests[i] is {l, r}. Return the smallest spread of each test.
    static int[] reachAfterOneOff(int n, int[] parent, int[][] tests) {
        depth = new int[n + 1];
        place = new int[n + 1];
        nodeAt = new int[n];
        nodeAt[0] = 1;
        int levels = 32 - Integer.numberOfLeadingZeros(n);
        low = new int[levels][];
        low[0] = new int[n];
        int[] size = new int[n + 1], room = new int[n + 1];
        Arrays.fill(size, 1);
        room[1] = 1;
        for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
        for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
        for (int i = 2; i <= n; i++) {
            int p = parent[i];
            place[i] = room[p];
            room[p] += size[i];
            room[i] = place[i] + 1;
            nodeAt[place[i]] = i;
            low[0][place[i]] = place[p];
        }
        table = new int[levels][][];
        table[0] = new int[n][];
        for (int i = 0; i < n; i++) table[0][i] = new int[] {0, i + 1, i + 1};
        for (int k = 1; k < levels; k++) {
            int length = n - (1 << k) + 1, half = 1 << (k - 1);
            low[k] = new int[length];
            for (int i = 0; i < length; i++) low[k][i] = Math.min(low[k - 1][i], low[k - 1][i + half]);
        }
        for (int k = 1; k < levels; k++) {
            int length = n - (1 << k) + 1, half = 1 << (k - 1);
            table[k] = new int[length][];
            for (int i = 0; i < length; i++) table[k][i] = join(table[k - 1][i], table[k - 1][i + half]);
        }
        int[] answers = new int[tests.length];
        for (int i = 0; i < tests.length; i++) {
            int l = tests[i][0], r = tests[i][1];
            int[] whole = block(l, r);
            answers[i] = Math.min(without(l, r, whole[1]), without(l, r, whole[2]));  // viz: test
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] tests = new int[q][2];
        for (int i = 0; i < q; i++) {
            tests[i][0] = in.nextInt();
            tests[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : reachAfterOneOff(n, parent, tests)) out.append(answer).append('\n');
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
