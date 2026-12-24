import java.io.*;
import java.util.*;

public class Main {
    static int gridReady(int n, int[] t, int[][] rules) {
        int[] head = new int[n], next = new int[rules.length], to = new int[rules.length];
        Arrays.fill(head, -1);
        int[] waits = new int[n], start = new int[n], queue = new int[n];
        for (int i = 0; i < rules.length; i++) {
            int u = rules[i][0] - 1, v = rules[i][1] - 1;
            to[i] = v;
            next[i] = head[u];
            head[u] = i;
            waits[v]++;
        }
        int size = 0, last = 0;
        for (int i = 0; i < n; i++)
            if (waits[i] == 0) queue[size++] = i;
        for (int h = 0; h < size; h++) {
            int u = queue[h];
            int done = start[u] + t[u];  // viz: finish
            last = Math.max(last, done);
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = to[e];
                start[v] = Math.max(start[v], done);
                if (--waits[v] == 0) queue[size++] = v;
            }
        }
        return size == n ? last : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        int[][] rules = new int[m][2];
        for (int i = 0; i < m; i++) {
            rules[i][0] = in.nextInt();
            rules[i][1] = in.nextInt();
        }
        System.out.println(gridReady(n, t, rules));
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
