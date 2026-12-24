import java.io.*;
import java.util.*;

public class Main {
    static boolean enough(List<List<int[]>> ferry, int level, int k) {
        int n = ferry.size() - 1;
        int[] rides = new int[n + 1];
        Arrays.fill(rides, -1);
        rides[1] = 0;
        int[] order = new int[n + 1];
        order[0] = 1;
        int size = 1;
        for (int head = 0; head < size; head++) {
            int x = order[head];
            for (int[] f : ferry.get(x))
                if (f[1] <= level && rides[f[0]] < 0) {
                    rides[f[0]] = rides[x] + 1;
                    order[size++] = f[0];
                }
        }
        return rides[n] >= 0 && rides[n] <= k;  // viz: check
    }

    // Return the smallest pass level that reaches n within k rides, or -1.
    static int cheapestPass(int n, int[] u, int[] v, int[] w, int k) {
        if (n == 1) return 0;
        List<List<int[]>> ferry = new ArrayList<>();
        for (int i = 0; i <= n; i++) ferry.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            ferry.get(u[i]).add(new int[] {v[i], w[i]});
            ferry.get(v[i]).add(new int[] {u[i], w[i]});
        }
        int[] levels = w.clone();
        Arrays.sort(levels);
        if (levels.length == 0 || !enough(ferry, levels[levels.length - 1], k)) return -1;
        int low = 0, high = levels.length - 1;
        while (low < high) {
            int mid = (low + high) / 2;  // viz: try
            if (enough(ferry, levels[mid], k)) high = mid;
            else low = mid + 1;
        }
        return levels[low];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] u = new int[m], v = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(cheapestPass(n, u, v, w, k));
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
