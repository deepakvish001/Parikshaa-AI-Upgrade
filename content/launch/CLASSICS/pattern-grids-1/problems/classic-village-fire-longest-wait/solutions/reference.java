import java.io.*;
import java.util.*;

public class Main {
    // distance from all the start cells, moving only over cells that are not blocked
    static int[] spread(char[] text, int width, int[] todo, int size, String blocked) {
        int[] dist = new int[text.length];
        Arrays.fill(dist, text.length);
        for (int i = 0; i < size; i++) dist[todo[i]] = 0;
        int[] steps = {-width, width, -1, 1};
        for (int head = 0; head < size; head++) {
            int at = todo[head];
            for (int d : steps) {
                int to = at + d;
                if (dist[to] == text.length && blocked.indexOf(text[to]) < 0) {
                    dist[to] = dist[at] + 1;
                    todo[size++] = to;
                }
            }
        }
        return dist;
    }

    // grid holds equal-length rows. Return the longest wait, -1 or 1000000000.
    static int longestWait(String[] grid) {
        int width = grid[0].length() + 2;
        String edge = "#".repeat(width);
        StringBuilder all = new StringBuilder(edge);
        for (String row : grid) all.append('#').append(row).append('#');
        char[] text = all.append(edge).toString().toCharArray();
        int never = text.length;
        int start = all.indexOf("S"), goal = all.indexOf("E");
        int[] todo = new int[never];
        int size = 0;
        for (int at = 0; at < never; at++)
            if (text[at] == 'F') todo[size++] = at;
        int[] fire = spread(text, width, todo, size, "#");
        todo[0] = start;
        int[] walk = spread(text, width, todo, 1, "#F");
        if (walk[goal] == never) return -1;
        if (fire[goal] == never) return 1000000000;
        int slack = fire[goal] - walk[goal];  // viz: slack
        if (slack < 0) return -1;
        int[] when = new int[never];
        Arrays.fill(when, -1);
        when[start] = slack;
        todo[0] = start;
        size = fire[start] > slack ? 1 : 0;
        int[] steps = {-width, width, -1, 1};
        for (int head = 0; head < size; head++) {
            int at = todo[head];
            int minute = when[at] + 1;  // viz: walk
            for (int d : steps) {
                int to = at + d;
                if (text[to] == '#' || when[to] >= 0) continue;
                if (to == goal && fire[to] >= minute) return slack;  // viz: out
                if (fire[to] > minute) {
                    when[to] = minute;
                    todo[size++] = to;
                }
            }
        }
        return slack - 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(longestWait(grid));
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
