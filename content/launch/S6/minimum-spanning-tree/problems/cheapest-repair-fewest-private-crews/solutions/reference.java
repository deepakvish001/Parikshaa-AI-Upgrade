import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // Each road is {u, v, c, t}. Return {total, private}, or null if impossible.
    static long[] bestPlan(int n, int[][] roads) {
        Arrays.sort(roads, (a, b) -> a[2] != b[2] ? Integer.compare(a[2], b[2]) : Integer.compare(a[3], b[3]));
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) parent[i] = i;
        long total = 0, priv = 0;
        int groups = n;
        for (int[] r : roads) {
            int a = find(parent, r[0]), b = find(parent, r[1]);
            if (a != b) {  // viz: road
                parent[a] = b;
                total += r[2];
                priv += r[3];
                groups--;
            }
        }
        return groups == 1 ? new long[] {total, priv} : null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][4];
        for (int[] r : roads)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        long[] answer = bestPlan(n, roads);
        System.out.println(answer == null ? "-1" : answer[0] + " " + answer[1]);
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
