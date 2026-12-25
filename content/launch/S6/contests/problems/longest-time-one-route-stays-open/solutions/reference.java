import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] group, int x) {
        while (group[x] != x) x = group[x] = group[group[x]];
        return x;
    }

    // corridor i joins u[i] and v[i] and is open from l[i] to r[i]. Return the number of minutes.
    static int longestStay(int n, int[] u, int[] v, int[] l, int[] r) {
        int m = u.length;
        long[] keys = new long[m];
        for (int i = 0; i < m; i++) keys[i] = (long) (1000000000 - r[i]) * 2048 + i;
        Arrays.sort(keys);
        int[] starts = l.clone();
        Arrays.sort(starts);
        int best = 0;
        int[] group = new int[n + 1];
        for (int s = 0; s < m; s++) {
            int start = starts[s];
            if (s > 0 && starts[s - 1] == start) continue;
            for (int x = 0; x <= n; x++) group[x] = x;
            for (long key : keys) {
                int i = (int) (key % 2048);
                if (r[i] - start + 1 <= best) break;
                if (l[i] > start) continue;
                int a = findRoot(group, u[i]), b = findRoot(group, v[i]);
                group[a] = b;  // viz: join
                if (findRoot(group, 1) == findRoot(group, n)) {
                    best = r[i] - start + 1;  // viz: better
                    break;
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] u = new int[m], v = new int[m], l = new int[m], r = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(longestStay(n, u, v, l, r));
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
