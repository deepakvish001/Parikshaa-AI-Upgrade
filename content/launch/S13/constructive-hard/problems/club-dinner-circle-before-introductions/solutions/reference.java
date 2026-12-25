import java.io.*;
import java.util.*;

public class Main {
    // friends[i] and partners[i] are pairs {x, y}, members count from 1. Return the circle.
    static int[] seatCircle(int n, int[][] friends, int[][] partners) {
        int need = n + partners.length, never = n * n;
        int[][] since = new int[n + 1][n + 1];  // 0: friends today, t: since introduction t
        for (int[] row : since) Arrays.fill(row, never);
        int[] known = new int[n + 1];
        for (int[] p : friends) {
            since[p[0]][p[1]] = 0;
            since[p[1]][p[0]] = 0;
            known[p[0]]++;
            known[p[1]]++;
        }
        List<int[]> meetings = new ArrayList<>();
        ArrayDeque<Integer> todo = new ArrayDeque<>();
        boolean[] waiting = new boolean[n + 1];
        for (int x = 1; x <= n; x++) {
            todo.push(x);
            waiting[x] = true;
        }
        while (!todo.isEmpty()) {
            int x = todo.pop();
            waiting[x] = false;
            for (int y = 1; y <= n; y++) {
                if (y == x || since[x][y] != never || known[x] + known[y] < need) continue;
                int[] pair = {x, y};
                meetings.add(pair);
                since[x][y] = meetings.size();
                since[y][x] = meetings.size();
                for (int z : pair) {
                    known[z]++;
                    if (!waiting[z]) {
                        waiting[z] = true;
                        todo.push(z);
                    }
                }
            }
        }

        int[][] beside = new int[n + 1][2];
        boolean[][] tied = new boolean[n + 1][n + 1];
        for (int[] p : partners) {
            tied[p[0]][p[1]] = true;
            tied[p[1]][p[0]] = true;
            beside[p[0]][beside[p[0]][0] == 0 ? 0 : 1] = p[1];
            beside[p[1]][beside[p[1]][0] == 0 ? 0 : 1] = p[0];
        }
        int[] circle = new int[n];
        int filled = 0;
        boolean[] seated = new boolean[n + 1];
        for (int start = 1; start <= n; start++) {
            int x = start;
            if (beside[x][1] != 0) continue;
            while (x != 0 && !seated[x]) {
                seated[x] = true;
                circle[filled++] = x;
                int after = 0;
                for (int z : beside[x]) if (z != 0 && !seated[z]) after = z;
                x = after;
            }
        }

        int[] line = new int[n];
        for (int t = meetings.size(); t > 0; t--) {
            int v = meetings.get(t - 1)[0], u = meetings.get(t - 1)[1];
            int i = 0;
            while (circle[i] != v) i++;  // viz: undo
            if (circle[(i + n - 1) % n] != u) {
                int keep = u;
                u = v;
                v = keep;
                i = 0;
                while (circle[i] != v) i++;
            }
            if (circle[(i + n - 1) % n] == u) {
                for (int s = 0; s < n; s++) line[s] = circle[(i + s) % n];
                int j = 0;
                while (since[line[j]][u] >= t || since[line[j + 1]][v] >= t || tied[line[j]][line[j + 1]]) j++;
                for (int s = 0; s < n; s++) circle[s] = s <= j ? line[j - s] : line[s];
            }
        }
        return circle;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] friends = new int[m][2], partners = new int[q][2];
        for (int[] p : friends) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        for (int[] p : partners) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : seatCircle(n, friends, partners)) out.append(x).append(' ');
        System.out.println(out);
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
