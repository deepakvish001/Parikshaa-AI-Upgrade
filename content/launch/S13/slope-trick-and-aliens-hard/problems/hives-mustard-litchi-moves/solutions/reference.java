import java.io.*;
import java.util.*;

public class Main {
    // Both lists are concave: the best sum for every total index.
    static long[] join(long[] x, long[] y) {
        if (x.length == 0 || y.length == 0) return new long[0];
        long[] out = new long[x.length + y.length - 1];
        int i = 0, j = 0;
        out[0] = x[0] + y[0];
        while (i + j + 1 < out.length) {
            if (j + 1 == y.length || (i + 1 < x.length && x[i + 1] - x[i] >= y[j + 1] - y[j])) i++;
            else j++;
            out[i + j] = x[i] + y[j];
        }
        return out;
    }

    // The larger value at every index; y starts `shift` places later.
    static long[] better(long[] x, long[] y, int shift) {
        long[] out = new long[Math.max(x.length, y.length == 0 ? 0 : y.length + shift)];
        Arrays.fill(out, -1);
        System.arraycopy(x, 0, out, 0, x.length);
        for (int i = 0; i < y.length; i++) out[i + shift] = Math.max(out[i + shift], y[i]);
        return out;
    }

    // best[a][b][m]: first place a, last place b, and 2 * m moves (2 * m + 1 if a != b)
    static long[][][] solve(int l, int r, int[] mustard, int[] litchi) {
        if (r - l == 1) return new long[][][] {{{mustard[l]}, {}}, {{}, {litchi[l]}}};
        int mid = (l + r) / 2;
        long[][][] first = solve(l, mid, mustard, litchi), second = solve(mid, r, mustard, litchi);
        // after[c][b]: the second half, when the hives stood at place c just before it
        long[][][] after = new long[2][2][], best = new long[2][2][];
        for (int c = 0; c < 2; c++)
            for (int b = 0; b < 2; b++) after[c][b] = better(second[c][b], second[1 - c][b], c == b ? 1 : 0);
        for (int a = 0; a < 2; a++)
            for (int b = 0; b < 2; b++)
                best[a][b] = better(join(first[a][b], after[b][b]), join(first[a][1 - b], after[1 - b][b]), a == b ? 1 : 0);
        return best;  // viz: cut
    }

    // Return the best incomes for 0, 1, ..., n - 1 moves.
    static long[] allMoves(int n, int[] mustard, int[] litchi) {
        long[][][] best = solve(0, n, mustard, litchi);
        long[] answer = new long[n];
        for (int k = 0; k < n; k++)
            for (int a = 0; a < 2; a++) {
                long[] list = best[a][a ^ (k % 2)];
                if (k / 2 < list.length) answer[k] = Math.max(answer[k], list[k / 2]);
            }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] mustard = new int[n], litchi = new int[n];
        for (int i = 0; i < n; i++) mustard[i] = in.nextInt();
        for (int i = 0; i < n; i++) litchi[i] = in.nextInt();
        long[] answer = allMoves(n, mustard, litchi);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) out.append(answer[k]).append(k + 1 < n ? ' ' : '\n');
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
