import java.io.*;
import java.util.*;

public class Main {
    static int fewestFlights(int n, int k, int[][] flights) {
        List<int[]>[] out = new List[n + 1];
        for (int i = 0; i <= n; i++) out[i] = new ArrayList<>();
        for (int[] f : flights) out[f[0]].add(new int[] {f[1], f[2]});
        boolean[] seen = new boolean[(n + 1) * 4 * (k + 1)];
        List<int[]> queue = new ArrayList<>();
        queue.add(new int[] {1, 0, 0, 0});
        for (int h = 0; h < queue.size(); h++) {
            int[] s = queue.get(h);
            if (s[0] == n) return s[3];
            for (int[] f : out[s[0]]) {
                int v = f[0], a = f[1];
                int length = a == s[1] ? s[2] + 1 : 1;
                int key = length <= k ? (v * 4 + a) * (k + 1) + length : -1;
                if (key >= 0 && !seen[key]) {
                    seen[key] = true;
                    queue.add(new int[] {v, a, length, s[3] + 1});  // viz: go
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] flights = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) flights[i][j] = in.nextInt();
        System.out.println(fewestFlights(n, k, flights));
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
