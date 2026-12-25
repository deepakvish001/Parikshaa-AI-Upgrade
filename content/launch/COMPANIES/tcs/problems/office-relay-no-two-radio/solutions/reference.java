import java.io.*;
import java.util.*;

public class Main {
    // links holds {u, v, t}. Return the fewest hops from 1 to n, or -1.
    static int fewestHops(int n, int[][] links) {
        int m = links.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m], kind = new int[2 * m];
        Arrays.fill(head, -1);
        int used = 0;
        for (int[] link : links) {
            for (int side = 0; side < 2; side++) {
                int a = link[side], b = link[1 - side];
                to[used] = b;
                kind[used] = link[2];
                next[used] = head[a];
                head[a] = used++;
            }
        }
        int[] dist = new int[2 * n + 2], order = new int[2 * n + 2];
        Arrays.fill(dist, -1);
        dist[2] = 0;
        order[0] = 2;
        int size = 1;
        for (int at = 0; at < size; at++) {
            int state = order[at];
            int here = state / 2, last = state % 2;  // viz: take
            if (here == n) return dist[state];
            for (int e = head[here]; e >= 0; e = next[e]) {
                int nxt = 2 * to[e] + kind[e];
                if (!(last == 1 && kind[e] == 1) && dist[nxt] < 0) {
                    dist[nxt] = dist[state] + 1;
                    order[size++] = nxt;
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] links = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int k = 0; k < 3; k++) links[i][k] = in.nextInt();
        System.out.println(fewestHops(n, links));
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
