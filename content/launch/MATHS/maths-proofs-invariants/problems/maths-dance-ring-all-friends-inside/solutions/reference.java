import java.io.*;
import java.util.*;

public class Main {
    // pairs[i] is {u, v}. Return the ring.
    static int[] danceRing(int n, int[][] pairs) {
        int[] head = new int[n + 1];
        int[] next = new int[2 * pairs.length];
        int[] to = new int[2 * pairs.length];
        Arrays.fill(head, -1);
        int e = 0;
        for (int[] p : pairs) {
            for (int side = 0; side < 2; side++) {
                to[e] = p[1 - side];
                next[e] = head[p[side]];
                head[p[side]] = e++;
            }
        }
        int[] place = new int[n + 1];
        Arrays.fill(place, -1);
        int[] looked = head.clone();
        int[] path = new int[n];
        int size = 1;
        path[0] = 1;
        place[1] = 0;
        while (true) {
            int last = path[size - 1];
            int at = looked[last];
            while (at >= 0 && place[to[at]] >= 0) at = next[at];
            looked[last] = at;
            if (at < 0) break;
            place[to[at]] = size;
            path[size++] = to[at];  // viz: grow
        }
        int first = size;
        for (int at = head[path[size - 1]]; at >= 0; at = next[at]) first = Math.min(first, place[to[at]]);
        return Arrays.copyOfRange(path, first, size);  // viz: close
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] pairs = new int[m][];
        for (int i = 0; i < m; i++) pairs[i] = new int[] {in.nextInt(), in.nextInt()};
        int[] ring = danceRing(n, pairs);
        StringBuilder out = new StringBuilder();
        out.append(ring.length).append('\n');
        for (int i = 0; i < ring.length; i++) out.append(ring[i]).append(i + 1 < ring.length ? " " : "\n");
        System.out.print(out);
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
