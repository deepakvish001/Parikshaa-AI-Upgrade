import java.io.*;
import java.util.*;

public class Main {
    // a[0] is switch 1. job k is (ls[k], xs[k]). Return one answer per job.
    static int[] lampsNeeded(int[] a, int[] ls, int[] xs) {
        int n = a.length, q = ls.length;
        int[] head = new int[n + 1], next = new int[q];
        Arrays.fill(head, -1);
        for (int k = 0; k < q; k++) { next[k] = head[ls[k]]; head[ls[k]] = k; }
        int[] val = new int[30], pos = new int[30], answer = new int[q];
        for (int l = n; l >= 1; l--) {
            int v = a[l - 1], p = l;
            for (int b = 29; b >= 0 && v != 0; b--) {
                if (((v >> b) & 1) == 0) continue;
                if (val[b] == 0) { val[b] = v; pos[b] = p; break; }
                if (p < pos[b]) {
                    int t = val[b]; val[b] = v; v = t;
                    t = pos[b]; pos[b] = p; p = t;
                }
                v ^= val[b];
            }
            for (int k = head[l]; k >= 0; k = next[k]) {
                int x = xs[k], last = l - 1;
                for (int b = 29; b >= 0; b--) {
                    if (((x >> b) & 1) == 0 || val[b] == 0) continue;
                    x ^= val[b];  // viz: use
                    last = Math.max(last, pos[b]);
                }
                answer[k] = x != 0 ? -1 : last - l + 1;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], ls = new int[q], xs = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int k = 0; k < q; k++) { ls[k] = in.nextInt(); xs[k] = in.nextInt(); }
        StringBuilder out = new StringBuilder();
        for (int value : lampsNeeded(a, ls, xs)) out.append(value).append('\n');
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
