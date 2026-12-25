import java.io.*;
import java.util.*;

public class Main {
    static int fewestWalks(int n, int[][] corridors, int[] rooms) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        int edges = 0;
        for (int[] c : corridors) {
            to[++edges] = c[1];
            next[edges] = head[c[0]];
            head[c[0]] = edges;
            to[++edges] = c[0];
            next[edges] = head[c[1]];
            head[c[1]] = edges;
        }
        int[] parent = new int[n + 1], order = new int[n], down = new int[n + 1];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int room = order[i];
            for (int e = head[room]; e != 0; e = next[e])
                if (to[e] != parent[room]) {
                    parent[to[e]] = room;
                    order[size++] = to[e];
                }
        }
        boolean[] needed = new boolean[n + 1];
        for (int room : rooms) needed[room] = true;
        int used = 0, longest = 0;
        for (int i = n - 1; i > 0; i--) {
            int room = order[i];
            if (!needed[room]) continue;
            int up = parent[room];
            needed[up] = true;
            used++;
            longest = Math.max(longest, down[up] + down[room] + 1);  // viz: join
            down[up] = Math.max(down[up], down[room] + 1);
        }
        return 2 * used - longest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] corridors = new int[n - 1][2];
        for (int[] c : corridors) { c[0] = in.nextInt(); c[1] = in.nextInt(); }
        int[] rooms = new int[m];
        for (int i = 0; i < m; i++) rooms[i] = in.nextInt();
        System.out.println(fewestWalks(n, corridors, rooms));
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
