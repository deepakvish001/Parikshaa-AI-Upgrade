import java.io.*;
import java.util.*;

public class Main {
    static int[] countShapes(int[] p, int m) {
        int n = p.length;
        int[] before = new int[n], after = new int[n], last = new int[100001];
        Arrays.fill(before, -1);
        Arrays.fill(after, -1);
        Arrays.fill(last, -1);
        for (int i = 0; i < n; i++) {
            if (last[p[i]] >= 0) {
                before[i] = last[p[i]];
                after[last[p[i]]] = i;
            }
            last[p[i]] = i;
        }
        long[] mods = {998244353L, 1004535809L}, bases = {135791, 246809}, total = {0, 0};
        long[][] powers = new long[2][n + 1];
        for (int k = 0; k < 2; k++) {
            powers[k][0] = 1;
            for (int i = 1; i <= n; i++) powers[k][i] = powers[k][i - 1] * bases[k] % mods[k];
        }
        for (int j = 0; j < m; j++)
            if (before[j] >= 0)
                for (int k = 0; k < 2; k++) total[k] = (total[k] + (j - before[j]) * powers[k][j]) % mods[k];
        long[] keys = new long[n - m + 1];
        for (int l = 0; l + m <= n; l++) {
            long first = total[0] * powers[0][n - l] % mods[0];
            long second = total[1] * powers[1][n - l] % mods[1];
            keys[l] = first << 31 | second;  // viz: window
            if (l + m == n) break;
            int x = after[l], j = l + m;
            for (int k = 0; k < 2; k++) {
                if (x >= 0 && x < j) total[k] = (total[k] - (x - l) * powers[k][x] % mods[k] + mods[k]) % mods[k];
                if (before[j] > l) total[k] = (total[k] + (j - before[j]) * powers[k][j]) % mods[k];
            }
        }
        Arrays.sort(keys);
        int shapes = 0, best = 0, run = 0;
        for (int i = 0; i < keys.length; i++) {
            run++;
            if (i + 1 == keys.length || keys[i + 1] != keys[i]) {
                shapes++;
                best = Math.max(best, run);
                run = 0;
            }
        }
        return new int[] {shapes, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[] answer = countShapes(p, m);
        System.out.println(answer[0] + " " + answer[1]);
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
