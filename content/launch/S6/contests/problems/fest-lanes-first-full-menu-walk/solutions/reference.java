import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] up, int x) {
        while (up[x] != x) {
            up[x] = up[up[x]];
            x = up[x];
        }
        return x;
    }
    // kind[i] for stalls 1..n, lane j joins a[j] and b[j] (j = 0..m-1). Return the number of opened lanes or -1.
    static int firstLane(int n, int k, int m, int[] kind, int[] a, int[] b) {
        if (k == 1) return 0;
        int[] up = new int[n + 1];
        List<HashSet<Integer>> sold = new ArrayList<>();
        sold.add(null);
        for (int i = 1; i <= n; i++) {
            up[i] = i;
            sold.add(new HashSet<>(Collections.singleton(kind[i])));
        }
        for (int j = 0; j < m; j++) {
            int x = root(up, a[j]), y = root(up, b[j]);
            if (x == y) continue;  // viz: same
            if (sold.get(x).size() < sold.get(y).size()) {
                int t = x;
                x = y;
                y = t;
            }
            up[y] = x;
            sold.get(x).addAll(sold.get(y));  // viz: join
            sold.set(y, null);
            if (sold.get(x).size() == k) return j + 1;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[] kind = new int[n + 1];
        for (int i = 1; i <= n; i++) kind[i] = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        System.out.println(firstLane(n, k, m, kind, a, b));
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
