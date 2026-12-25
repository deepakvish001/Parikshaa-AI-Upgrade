import java.io.*;
import java.util.*;

public class Main {
    // grid holds equal-length rows. Return the fewest pushes, or -1.
    static int fewestPushes(String[] grid) {
        int width = grid[0].length() + 2;
        String edge = "#".repeat(width);
        StringBuilder all = new StringBuilder(edge);
        for (String row : grid) all.append('#').append(row).append('#');
        char[] text = all.append(edge).toString().toCharArray();
        int goal = all.indexOf("T");
        int[] steps = {-width, width, -1, 1};
        boolean[] seen = new boolean[text.length * 4];
        ArrayDeque<int[]> q = new ArrayDeque<>();
        q.add(new int[] {all.indexOf("B"), all.indexOf("S"), 0});
        int[] todo = new int[text.length];
        while (!q.isEmpty()) {
            int[] state = q.poll();  // viz: take
            int crate = state[0], man = state[1], pushes = state[2];
            boolean[] reach = new boolean[text.length];
            reach[man] = true;
            int top = 0;
            todo[top++] = man;
            while (top > 0) {
                int at = todo[--top];
                for (int d : steps) {
                    int to = at + d;
                    if (!reach[to] && text[to] != '#' && to != crate) {
                        reach[to] = true;
                        todo[top++] = to;
                    }
                }
            }
            for (int k = 0; k < 4; k++) {
                int d = steps[k], to = crate + d;
                if (reach[crate - d] && text[to] != '#' && !seen[to * 4 + k]) {
                    if (to == goal) return pushes + 1;  // viz: goal
                    seen[to * 4 + k] = true;
                    q.add(new int[] {to, crate, pushes + 1});  // viz: push
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(fewestPushes(grid));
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
