import java.io.*;
import java.util.*;

public class Main {
    // Door i+1 joins doors[i][0] and doors[i][1] and is bricked on day i+1 if i+1 <= d.
    static int[] partDays(int n, int d, int[][] doors, int[][] pairs) {
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        int[] stamp = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int i = doors.length; i >= 1; i--) {
            int u = doors[i - 1][0], v = doors[i - 1][1];
            while (parent[u] != u) u = parent[u];
            while (parent[v] != v) v = parent[v];
            if (u == v) continue;
            if (size[u] < size[v]) {
                int t = u;
                u = v;
                v = t;
            }
            parent[v] = u;
            size[u] += size[v];
            stamp[v] = Math.min(i, d + 1);  // viz: join
        }
        int[] answer = new int[pairs.length];
        for (int q = 0; q < pairs.length; q++) {
            int x = pairs[q][0], y = pairs[q][1];
            int best = d + 1;
            while (x != y) {
                if (size[x] > size[y]) {
                    int t = x;
                    x = y;
                    y = t;
                }
                if (parent[x] == x) {
                    best = 0;
                    break;
                }
                best = Math.min(best, stamp[x]);
                x = parent[x];
            }
            answer[q] = best == d + 1 ? -1 : best;  // viz: pair
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt(), k = in.nextInt();
        int[][] doors = new int[m][2];
        int[][] pairs = new int[k][2];
        for (int[] e : doors) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        for (int[] e : pairs) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : partDays(n, d, doors, pairs)) out.append(a).append(' ');
        System.out.println(out.toString().trim());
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
