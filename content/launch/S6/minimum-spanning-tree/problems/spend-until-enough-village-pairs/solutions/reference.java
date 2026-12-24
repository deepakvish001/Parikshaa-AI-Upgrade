import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // Each road is {u, v, c} in input order. Return {roads repaired, money}, or null.
    static long[] repairUntil(int n, long P, int[][] roads) {
        Arrays.sort(roads, (a, b) -> Integer.compare(a[2], b[2]));
        int[] parent = new int[n + 1], size = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        long pairs = 0, spent = 0, done = 0;
        for (int[] r : roads) {
            int a = find(parent, r[0]), b = find(parent, r[1]);
            if (a != b) {  // viz: join
                pairs += (long) size[a] * size[b];
                parent[a] = b;
                size[b] += size[a];
                done++;
                spent += r[2];
                if (pairs >= P) return new long[] {done, spent};
            }
        }
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long P = in.nextLong();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        long[] answer = repairUntil(n, P, roads);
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
