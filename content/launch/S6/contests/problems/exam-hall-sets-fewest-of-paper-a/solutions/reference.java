import java.io.*;
import java.util.*;

public class Main {
    // rules[i] = {u, v, w}. paper[x] is 'A', 'B', or 0 when nothing is given. Return the number or -1.
    static int fewestA(int n, int[][] rules, char[] paper) {
        int[] head = new int[n + 1];
        Arrays.fill(head, -1);
        int m = rules.length;
        int[] to = new int[2 * m], nxt = new int[2 * m], bit = new int[2 * m];
        int edges = 0;
        for (int[] r : rules) {
            for (int d = 0; d < 2; d++) {
                to[edges] = r[1 - d];
                bit[edges] = r[2];
                nxt[edges] = head[r[d]];
                head[r[d]] = edges++;
            }
        }
        int[] side = new int[n + 1], group = new int[n + 1];
        Arrays.fill(side, -1);
        int total = 0;
        for (int start = 1; start <= n; start++) {
            if (side[start] >= 0) continue;
            side[start] = 0;
            group[0] = start;
            int tail = 1;
            int[] size = new int[2];
            boolean[] flip = new boolean[2];
            for (int h = 0; h < tail; h++) {
                int u = group[h];
                size[side[u]]++;
                if (paper[u] != 0) flip[side[u] ^ (paper[u] == 'A' ? 0 : 1)] = true;
                for (int e = head[u]; e >= 0; e = nxt[e]) {
                    int v = to[e];
                    if (side[v] < 0) {
                        side[v] = side[u] ^ bit[e];  // viz: colour
                        group[tail++] = v;
                    } else if (side[v] != (side[u] ^ bit[e])) {
                        return -1;
                    }
                }
            }
            if (flip[0] && flip[1]) return -1;
            total += flip[0] ? size[0] : flip[1] ? size[1] : Math.min(size[0], size[1]);  // viz: group
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] rules = new int[m][];
        for (int i = 0; i < m; i++) rules[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        char[] paper = new char[n + 1];
        for (int i = 0; i < k; i++) {
            int x = in.nextInt();
            paper[x] = in.next().charAt(0);
        }
        System.out.println(fewestA(n, rules, paper));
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
