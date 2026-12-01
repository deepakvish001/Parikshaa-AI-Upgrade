import java.io.*;
import java.util.*;

public class Main {
    // Backtracking in increasing order, so the ways come out in dictionary order. A branch is kept
    // only if it can still be finished: r numbers taken from v, v + 1, ..., n can make exactly every
    // total between the r smallest (v + ... + v + r - 1) and the r largest (n - r + 1 + ... + n).
    static int N, M, depth;
    static int[] path;
    static List<int[]> ways;

    static void pick(int start, int r, long rem) {
        if (r == 0) {
            ways.add(Arrays.copyOf(path, depth));  // viz: found
            return;
        }
        for (int v = start; v <= N - r + 1; v++) {
            long low = (long) r * v + (long) r * (r - 1) / 2;
            if (low > rem) break;
            long high = v + (long) (r - 1) * N - (long) (r - 1) * (r - 2) / 2;
            if (high < rem) continue;
            path[depth++] = v;  // viz: choose
            pick(v + 1, r - 1, rem - v);
            depth--;
            if (ways.size() == M) return;
        }
    }

    static List<int[]> firstWays(int n, int k, long s, int m) {
        N = n;
        M = m;
        depth = 0;
        path = new int[k];
        ways = new ArrayList<>();
        pick(1, k, s);
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long s = in.nextLong();
            int m = in.nextInt();
            List<int[]> res = firstWays(n, k, s, m);
            sb.append(res.size()).append('\n');
            for (int[] w : res) {
                for (int i = 0; i < w.length; i++) {
                    if (i > 0) sb.append(' ');
                    sb.append(w[i]);
                }
                sb.append('\n');
            }
        }
        System.out.print(sb);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
