import java.io.*;
import java.util.*;

public class Main {
    // corridors[i] = {u, v}. Return a string of > and <, one per corridor.
    static String orientCorridors(int n, int[][] corridors) {
        int m = corridors.length;
        int[] head = new int[n + 1], next = new int[2 * (m + n)], id = new int[2 * (m + n)], cross = new int[m + n], degree = new int[n + 1];
        java.util.Arrays.fill(head, -1);
        int slots = 0, edges = 0;
        for (int[] c : corridors) {
            cross[edges] = c[0] ^ c[1];
            for (int door : c) {
                id[slots] = edges;
                next[slots] = head[door];
                head[door] = slots++;
                degree[door]++;
            }
            edges++;
        }
        for (int door = 1; door <= n; door++) {
            if (degree[door] % 2 == 0) continue;
            cross[edges] = door;
            for (int end : new int[] {0, door}) {
                id[slots] = edges;
                next[slots] = head[end];
                head[end] = slots++;
            }
            edges++;
        }
        boolean[] used = new boolean[edges];
        char[] way = new char[m];
        for (int start = 0; start <= n; start++) {
            int x = start;
            while (true) {
                while (head[x] >= 0 && used[id[head[x]]]) head[x] = next[head[x]];
                if (head[x] < 0) break;
                int e = id[head[x]];
                used[e] = true;  // viz: walk
                if (e < m) way[e] = x == corridors[e][0] ? '>' : '<';
                x ^= cross[e];
            }
        }
        return new String(way);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] corridors = new int[m][2];
        for (int[] c : corridors) { c[0] = in.nextInt(); c[1] = in.nextInt(); }
        System.out.println(orientCorridors(n, corridors));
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
