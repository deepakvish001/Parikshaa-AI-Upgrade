import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] parent, long[] above, int x) {
        ArrayList<Integer> path = new ArrayList<>();
        while (parent[x] != x) {
            path.add(x);
            x = parent[x];
        }
        long total = 0;
        for (int i = path.size() - 1; i >= 0; i--) {
            int v = path.get(i);
            total += above[v];
            above[v] = total;
            parent[v] = x;
        }
        return x;
    }
    // lines[i] is {1, a, b, d} or {2, a, b, 0}. Returns the output lines.
    static List<String> heightReports(int n, int[][] lines) {
        int[] parent = new int[n + 1];
        long[] above = new long[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        List<String> out = new ArrayList<>();
        int thrown = 0;
        for (int[] line : lines) {
            int kind = line[0], a = line[1], b = line[2];
            int ra = findRoot(parent, above, a);
            int rb = findRoot(parent, above, b);  // viz: line
            if (kind == 2) {
                out.add(ra == rb ? Long.toString(above[b] - above[a]) : "unknown");
            } else if (ra != rb) {
                parent[rb] = ra;
                above[rb] = above[a] + line[3] - above[b];
            } else if (above[b] - above[a] != line[3]) {
                thrown++;
            }
        }
        out.add(Integer.toString(thrown));
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] lines = new int[q][4];
        for (int i = 0; i < q; i++) {
            lines[i][0] = in.nextInt();
            lines[i][1] = in.nextInt();
            lines[i][2] = in.nextInt();
            if (lines[i][0] == 1) lines[i][3] = in.nextInt();
        }
        System.out.println(String.join("\n", heightReports(n, lines)));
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
