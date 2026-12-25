import java.io.*;
import java.util.*;

public class Main {
    // checks[i] = {l1, r1, l2, r2}, 1-based. Return {shade, difference} per check.
    static int[][] firstMismatch(int n, int[] shade, int[][] checks) {
        int[] sorted = shade.clone();
        Arrays.sort(sorted);
        int m = 0;
        for (int i = 0; i < n; i++)
            if (i == 0 || sorted[i] != sorted[i - 1]) sorted[m++] = sorted[i];
        Random rng = new Random(987654321L);
        long[] weight = new long[m];
        for (int i = 0; i < m; i++) weight[i] = rng.nextLong();
        int cap = n * 18 + 2;
        int[] left = new int[cap], right = new int[cap], count = new int[cap], roots = new int[n + 1];
        long[] mix = new long[cap];
        int used = 1, top = m - 1;
        for (int i = 0; i < n; i++) {
            int at = Arrays.binarySearch(sorted, 0, m, shade[i]);
            int old = roots[i], lo = 0, hi = top;
            roots[i + 1] = used;
            while (true) {
                int node = used++;
                count[node] = count[old] + 1;
                mix[node] = mix[old] + weight[at];
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (at <= mid) {
                    left[node] = used;
                    right[node] = right[old];
                    old = left[old];
                    hi = mid;
                } else {
                    left[node] = left[old];
                    right[node] = used;
                    old = right[old];
                    lo = mid + 1;
                }
            }
        }
        int[][] out = new int[checks.length][2];
        for (int i = 0; i < checks.length; i++) {
            int a = roots[checks[i][0] - 1], b = roots[checks[i][1]], c = roots[checks[i][2] - 1], d = roots[checks[i][3]];
            if (mix[b] - mix[a] == mix[d] - mix[c]) {
                continue;  // viz: twin
            }
            int lo = 0, hi = top;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (mix[left[b]] - mix[left[a]] != mix[left[d]] - mix[left[c]]) {
                    a = left[a]; b = left[b]; c = left[c]; d = left[d]; hi = mid;  // viz: down
                } else {
                    a = right[a]; b = right[b]; c = right[c]; d = right[d]; lo = mid + 1;  // viz: over
                }
            }
            out[i] = new int[] {sorted[lo], count[b] - count[a] - count[d] + count[c]};  // viz: found
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] shade = new int[n];
        for (int i = 0; i < n; i++) shade[i] = in.nextInt();
        int[][] checks = new int[q][4];
        for (int[] c : checks)
            for (int k = 0; k < 4; k++) c[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int[] p : firstMismatch(n, shade, checks)) sb.append(p[0]).append(' ').append(p[1]).append('\n');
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
