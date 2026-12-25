import java.io.*;
import java.util.*;

public class Main {
    static int top(int[] root, int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    }

    static long inverse(long value, long mod) {
        long result = 1;
        for (long e = mod - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = result * value % mod;
            value = value * value % mod;
        }
        return result;
    }

    // a[i] is the treasury of island i + 1. Return {score, sets} after every route.
    static long[][] patrolReport(int[] a, int[][] routes) {
        long mod = 1000000007;
        int n = a.length;
        int[] root = new int[n], low = a.clone(), many = new int[n];
        boolean[] ring = new boolean[n];
        for (int i = 0; i < n; i++) {
            root[i] = i;
            many[i] = 1;
        }
        long score = 0, ways = 1;
        long[][] answer = new long[routes.length][];
        for (int j = 0; j < routes.length; j++) {
            int x = top(root, routes[j][0] - 1), y = top(root, routes[j][1] - 1);
            for (int side = 0; side < (x == y ? 1 : 2); side++) {
                int r = side == 0 ? x : y;
                if (ring[r]) continue;
                score += low[r];
                ways = ways * inverse(many[r], mod) % mod;
            }
            if (x == y) {
                ring[x] = true;
            } else {
                root[y] = x;
                ring[x] |= ring[y];
                if (low[y] < low[x]) {
                    low[x] = low[y];
                    many[x] = many[y];
                } else if (low[y] == low[x]) {
                    many[x] += many[y];
                }
            }
            if (!ring[x]) {
                score -= low[x];
                ways = ways * many[x] % mod;
            }
            answer[j] = new long[] {score, ways};  // viz: route
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] routes = new int[m][2];
        for (int[] route : routes) {
            route[0] = in.nextInt();
            route[1] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long[] row : patrolReport(a, routes)) text.append(row[0]).append(' ').append(row[1]).append('\n');
        System.out.print(text);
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
