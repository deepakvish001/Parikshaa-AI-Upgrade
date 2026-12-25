import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] root, int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    }

    // street i goes from u[i] to v[i]. Return the fewest new streets.
    static int newStreets(int n, int[] u, int[] v) {
        int[] root = new int[n + 1], balance = new int[n + 1], surplus = new int[n + 1];
        boolean[] used = new boolean[n + 1];
        for (int x = 0; x <= n; x++) root[x] = x;
        for (int i = 0; i < u.length; i++) {
            balance[u[i]]++;
            balance[v[i]]--;
            used[u[i]] = true;
            used[v[i]] = true;
            root[findRoot(root, u[i])] = findRoot(root, v[i]);
        }
        for (int x = 1; x <= n; x++)
            if (balance[x] > 0) surplus[findRoot(root, x)] += balance[x];
        int total = 0;
        for (int x = 1; x <= n; x++) {
            if (used[x] && findRoot(root, x) == x) {
                total += surplus[x] > 0 ? surplus[x] : 1;  // viz: group
            }
        }
        return total - 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(newStreets(n, u, v));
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
