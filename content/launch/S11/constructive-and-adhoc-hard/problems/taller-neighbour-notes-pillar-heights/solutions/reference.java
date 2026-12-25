import java.io.*;
import java.util.*;

public class Main {
    // b[i] is the taller neighbour of pillar i. Return the heights, or an empty array if no row matches.
    static int[] restoreHeights(int[] b) {
        int n = b.length;
        int[] cap = new int[n], count = new int[n + 1], first = new int[n + 1], last = new int[n + 1];
        int[] heights = new int[n];
        for (int i = 0; i < n; i++) {
            cap[i] = n;
            if (i > 0) cap[i] = Math.min(cap[i], b[i - 1]);
            if (i + 1 < n) cap[i] = Math.min(cap[i], b[i + 1]);
            if (count[b[i]] == 0) first[b[i]] = i;
            last[b[i]] = i;
            count[b[i]]++;
        }
        for (int v = 1; v <= n; v++) {
            if (count[v] == 0) continue;
            if (count[v] > 2 || (count[v] == 2 && last[v] - first[v] != 2)) return new int[0];
            int spot = -1;
            for (int i : new int[] {last[v] - 1, first[v] + 1})
                if (i >= 0 && i < n && cap[i] == v) spot = i;
            if (spot < 0) return new int[0];
            heights[spot] = v;  // viz: must
        }
        int[] head = new int[n + 1], next = new int[n];
        Arrays.fill(head, -1);
        for (int i = n - 1; i >= 0; i--) {
            next[i] = head[cap[i]];
            head[cap[i]] = i;
        }
        int value = 1;
        for (int limit = 1; limit <= n; limit++) {
            for (int i = head[limit]; i >= 0; i = next[i]) {
                if (heights[i] != 0) continue;
                while (count[value] != 0) value++;
                if (value > limit) return new int[0];
                heights[i] = value;  // viz: fill
                value++;
            }
        }
        return heights;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] b = new int[n];
            for (int i = 0; i < n; i++) b[i] = in.nextInt();
            int[] heights = restoreHeights(b);
            if (heights.length == 0) out.append(-1);
            for (int i = 0; i < heights.length; i++) out.append(i > 0 ? " " : "").append(heights[i]);
            out.append('\n');
        }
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
