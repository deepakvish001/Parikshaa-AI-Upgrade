import java.io.*;
import java.util.*;

public class Main {
    // w[1..n] is the data, dish.charAt(s - 1) is '1' for a large dish. Return {s, strain}.
    static long[] bestStation(int n, long[] w, String dish, int[][] links) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int[] e : links) {
            for (int k = 0; k < 2; k++) {
                to[m] = e[1 - k];
                next[m] = head[e[k]];
                head[e[k]] = m++;
            }
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int h = 0; h < n; h++) {
            int x = order[h];
            for (int i = head[x]; i >= 0; i = next[i])
                if (to[i] != parent[x]) {
                    parent[to[i]] = x;
                    order[size++] = to[i];
                }
        }
        long total = 0;
        for (long d : w) total += d;
        long[] below = w.clone(), heavy = new long[n + 1];
        for (int i = n - 1; i > 0; i--) {
            int x = order[i], p = parent[x];
            below[p] += below[x];  // viz: add
            heavy[p] = Math.max(heavy[p], below[x]);
        }
        long best = 0, strain = -1;
        for (int s = 1; s <= n; s++) {
            if (dish.charAt(s - 1) != '1') continue;
            long here = Math.max(heavy[s], total - below[s]);
            if (strain < 0 || here < strain) {
                best = s;
                strain = here;
            }
        }
        return new long[] {best, strain};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] w = new long[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextLong();
        String dish = in.next();
        int[][] links = new int[n - 1][2];
        for (int[] e : links) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        long[] answer = bestStation(n, w, dish, links);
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
