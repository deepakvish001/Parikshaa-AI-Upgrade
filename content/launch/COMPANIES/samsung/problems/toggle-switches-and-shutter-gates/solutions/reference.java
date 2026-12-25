import java.io.*;
import java.util.*;

public class Main {
    static int fewestSteps(String[] mall) {
        int R = mall.length, C = mall[0].length();
        String all = String.join("", mall);
        char[] flat = all.toCharArray();
        int[] dist = new int[R * C * 16], queue = new int[R * C * 16];
        java.util.Arrays.fill(dist, -1);
        int start = all.indexOf('S') * 16, tail = 0;
        dist[start] = 0;
        queue[tail++] = start;
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        for (int head = 0; head < tail; head++) {
            int state = queue[head], cell = state / 16, mask = state % 16;
            if (flat[cell] == 'E') return dist[state];
            for (int d = 0; d < 4; d++) {
                int y = cell / C + dr[d], x = cell % C + dc[d];
                if (y < 0 || y >= R || x < 0 || x >= C) continue;
                char ch = flat[y * C + x];
                if (ch == '#' || (ch >= 'A' && ch <= 'D' && (mask >> (ch - 'A') & 1) == 0)) continue;
                int after = mask;
                if (ch >= 'a' && ch <= 'd') after ^= 1 << (ch - 'a');
                int nxt = (y * C + x) * 16 + after;
                if (dist[nxt] < 0) {
                    dist[nxt] = dist[state] + 1;  // viz: push
                    queue[tail++] = nxt;
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt();
        String[] mall = new String[R];
        for (int i = 0; i < R; i++) mall[i] = in.next();
        System.out.println(fewestSteps(mall));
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
