import java.io.*;
import java.util.*;

public class Main {
    static int[] parent;
    static long[] extra;

    static int find(int x) {
        List<Integer> path = new ArrayList<>();
        while (parent[x] != x) {
            path.add(x);
            x = parent[x];
        }
        long total = 0;
        for (int i = path.size() - 1; i >= 0; i--) {
            int y = path.get(i);
            total += extra[y];
            extra[y] = total;
            parent[y] = x;
        }
        return x;
    }

    // Each line is {1, a, b, w} or {2, a, b}. Return the output lines.
    static List<String> weighBoxes(int n, int[][] lines) {
        parent = new int[n + 1];
        extra = new long[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        List<String> out = new ArrayList<>();
        int thrown = 0;
        for (int[] l : lines) {
            int a = l[1], b = l[2];
            int ra = find(a), rb = find(b);  // viz: line
            if (l[0] == 2) {
                out.add(ra == rb ? String.valueOf(extra[b] - extra[a]) : "?");
            } else if (ra == rb) {
                if (extra[b] - extra[a] != l[3]) thrown++;
            } else {
                parent[rb] = ra;
                extra[rb] = extra[a] + l[3] - extra[b];
            }
        }
        out.add(String.valueOf(thrown));
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] lines = new int[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt(), a = in.nextInt(), b = in.nextInt();
            lines[i] = kind == 1 ? new int[] {1, a, b, in.nextInt()} : new int[] {2, a, b};
        }
        System.out.println(String.join("\n", weighBoxes(n, lines)));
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
