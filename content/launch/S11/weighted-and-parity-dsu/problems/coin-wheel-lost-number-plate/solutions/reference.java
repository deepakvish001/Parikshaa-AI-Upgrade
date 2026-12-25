import java.io.*;
import java.util.*;

public class Main {
    static int[] parent;
    static long[] shift;
    static long total;
    static int find(int x) {
        total = 0;
        while (parent[x] != x) { total += shift[x]; x = parent[x]; }
        return x;
    }
    static long common(long a, long b) {
        while (b != 0) { long r = a % b; a = b; b = r; }
        return a;
    }

    // lines holds {kind, a, b, d}; d is 0 for a question. Return the output lines joined by '\n'.
    static String wheelLog(int n, int[][] lines) {
        parent = new int[n + 1];
        shift = new long[n + 1];
        int[] size = new int[n + 1];
        for (int i = 0; i <= n; i++) { parent[i] = i; size[i] = 1; }
        long g = 0;
        StringBuilder out = new StringBuilder();
        for (int[] line : lines) {
            int ra = find(line[1]);
            long pa = total;
            int rb = find(line[2]);
            long pb = total;
            if (line[0] == 1) {
                long w = pa + line[3] - pb;
                if (ra == rb) {
                    g = common(g, Math.abs(w));  // viz: note
                } else {
                    if (size[ra] < size[rb]) { int t = ra; ra = rb; rb = t; w = -w; }
                    parent[rb] = ra;
                    shift[rb] = w;
                    size[ra] += size[rb];
                }
                out.append(g);
            } else if (ra != rb) {
                out.append('?');
            } else {
                long diff = pb - pa;
                if (g != 0) diff = (diff % g + g) % g;
                out.append(diff);  // viz: ask
            }
            out.append('\n');
        }
        if (out.length() > 0) out.setLength(out.length() - 1);
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] lines = new int[q][4];
        for (int[] line : lines) {
            line[0] = in.nextInt();
            line[1] = in.nextInt();
            line[2] = in.nextInt();
            if (line[0] == 1) line[3] = in.nextInt();
        }
        System.out.println(wheelLog(n, lines));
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
