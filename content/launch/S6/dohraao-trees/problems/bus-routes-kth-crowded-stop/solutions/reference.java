import java.io.*;
import java.util.*;

public class Main {
    static int[] kthCrowded(int n, int k, int[] parent, int[] r) {
        int[][] best = new int[n + 1][];
        for (int i = 1; i <= n; i++) best[i] = new int[] {r[i]};
        int[] answer = new int[n];
        for (int i = n; i > 0; i--) {
            answer[i - 1] = best[i].length >= k ? best[i][k - 1] : -1;  // viz: done
            if (i > 1) {
                int p = parent[i];
                int[] a = best[p], b = best[i];
                int[] both = new int[Math.min(k, a.length + b.length)];
                int x = 0, y = 0;
                for (int t = 0; t < both.length; t++) {
                    if (y >= b.length || (x < a.length && a[x] >= b[y])) both[t] = a[x++];
                    else both[t] = b[y++];
                }
                best[p] = both;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] r = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) r[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : kthCrowded(n, k, parent, r)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
