import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // Each road is {u, v, c, s}. Return the smallest total, or -1.
    static long totalRepair(int n, int[][] roads) {
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) parent[i] = i;
        long total = 0;
        int groups = n;
        ArrayList<int[]> freeRoads = new ArrayList<>();
        for (int[] r : roads) {
            if (r[3] == 0) {
                freeRoads.add(r);
                continue;
            }
            total += r[2];
            int a = find(parent, r[0]), b = find(parent, r[1]);
            if (a != b) {
                parent[a] = b;
                groups--;
            }
        }
        freeRoads.sort((p, q) -> Integer.compare(p[2], q[2]));
        for (int[] r : freeRoads) {
            int a = find(parent, r[0]), b = find(parent, r[1]);
            if (a != b) {  // viz: pick
                parent[a] = b;
                total += r[2];
                groups--;
            }
        }
        return groups == 1 ? total : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][4];
        for (int[] r : roads)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        System.out.println(totalRepair(n, roads));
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
