import java.io.*;
import java.util.*;

public class Main {
    static int size, cap;
    static int[][] trips, load;

    static void leaf(int p, int x) {
        for (int e = 0; e <= cap; e++) {
            boolean fits = e + x <= cap;
            trips[p][e] = fits ? 0 : 1;
            load[p][e] = fits ? e + x : x;
        }
    }

    static void pull(int p) {
        for (int e = 0; e <= cap; e++) {
            int mid = load[2 * p][e];
            trips[p][e] = trips[2 * p][e] + trips[2 * p + 1][mid];
            load[p][e] = load[2 * p + 1][mid];
        }
    }

    // queries[i] = {1, i, x} or {2, l, t}, 1-based. Return the answers of kind 2.
    static List<Integer> tripStarts(int n, int k, int[] w, int[][] queries) {
        cap = k;
        size = 1;
        while (size < n) size *= 2;
        trips = new int[2 * size][cap + 1];
        load = new int[2 * size][cap + 1];
        for (int p = 0; p < 2 * size; p++)
            for (int e = 0; e <= cap; e++) load[p][e] = e;
        for (int i = 0; i < n; i++) leaf(size + i, w[i]);
        for (int p = size - 1; p > 0; p--) pull(p);
        List<Integer> out = new ArrayList<>();
        for (int[] c : queries) {
            int a = c[1], b = c[2];
            if (c[0] == 1) {
                int p = size + a - 1;
                leaf(p, b);
                for (p /= 2; p > 0; p /= 2) pull(p);
                continue;
            }
            int need = b - 1;
            if (need == 0) {
                out.add(a);
                continue;
            }
            int p = size + a - 1, have = 0, answer = -1;
            while (true) {
                while (p % 2 == 0) p /= 2;
                int here = trips[p][have];  // viz: node
                if (here >= need) {
                    while (p < size) {
                        p *= 2;
                        if (trips[p][have] < need) {
                            need -= trips[p][have];
                            have = load[p][have];
                            p++;
                        }
                    }
                    answer = p - size + 1;
                    break;
                }
                need -= here;
                have = load[p][have];
                p++;
                if ((p & (p - 1)) == 0) break;
            }
            out.add(answer);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int v : tripStarts(n, k, w, queries)) sb.append(v).append('\n');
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
