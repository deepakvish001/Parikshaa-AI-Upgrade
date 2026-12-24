import java.io.*;
import java.util.*;

public class Main {
    // Return the level of each sapling, 0 for a repeat.
    static int[] plantLevels(int n, int[] tags) {
        int[] left = new int[n], right = new int[n], levels = new int[n];
        Arrays.fill(left, -1);
        Arrays.fill(right, -1);
        for (int i = 0; i < n; i++) {
            int t = tags[i], level = 1;
            if (i > 0) {
                int node = 0;
                while (true) {
                    if (tags[node] == t) {
                        level = 0;
                        break;
                    }
                    int[] side = t < tags[node] ? left : right;
                    level++;
                    if (side[node] == -1) {
                        side[node] = i;
                        break;
                    }
                    node = side[node];
                }
            }
            levels[i] = level;  // viz: plant
        }
        return levels;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] tags = new int[n];
        for (int i = 0; i < n; i++) tags[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int level : plantLevels(n, tags)) out.append(level).append(' ');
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
