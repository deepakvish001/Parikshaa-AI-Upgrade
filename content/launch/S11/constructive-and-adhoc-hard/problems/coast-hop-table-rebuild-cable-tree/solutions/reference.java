import java.io.*;
import java.util.*;

public class Main {
    // d is the k x k table. Return the cables as {tower, tower} pairs, or an empty list when impossible.
    static List<int[]> coastNetwork(int k, int[][] d) {
        int[][] path = new int[k][];
        path[0] = new int[] {1};
        List<int[]> cables = new ArrayList<>();
        int towers = k;
        for (int x = 1; x < k; x++) {
            int dx = d[0][x], shared = 0, base = 0;
            for (int y = 1; y < x; y++) {
                int s = dx + d[0][y] - d[x][y], g = s / 2;
                if (s % 2 != 0 || g < 1 || g >= dx || g >= d[0][y]) return new ArrayList<>();
                if (g > shared) {
                    shared = g;
                    base = y;
                }
            }
            int[] walk = Arrays.copyOf(path[base], dx + 1);
            for (int h = shared + 1; h <= dx; h++) {
                int tower = h == dx ? x + 1 : ++towers;
                cables.add(new int[] {walk[h - 1], tower});  // viz: cable
                walk[h] = tower;
            }
            path[x] = walk;
        }
        for (int x = 1; x < k; x++)
            for (int y = 1; y < x; y++) {
                int g = (d[0][x] + d[0][y] - d[x][y]) / 2;
                if (path[x][g] != path[y][g] || path[x][g + 1] == path[y][g + 1]) return new ArrayList<>();
            }
        return cables;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[][] d = new int[k][k];
        for (int i = 0; i < k; i++)
            for (int j = 0; j < k; j++) d[i][j] = in.nextInt();
        List<int[]> cables = coastNetwork(k, d);
        if (cables.isEmpty()) {
            System.out.println("NO");
            return;
        }
        StringBuilder out = new StringBuilder("YES\n").append(cables.size() + 1).append('\n');
        for (int[] c : cables) out.append(c[0]).append(' ').append(c[1]).append('\n');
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
