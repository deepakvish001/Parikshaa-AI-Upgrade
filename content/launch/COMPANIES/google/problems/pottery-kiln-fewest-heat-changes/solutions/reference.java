import java.io.*;
import java.util.*;

public class Main {
    static int fewestChanges(int n, int[] heat, int[][] rules) {
        int[] head = new int[n + 1], link = new int[rules.length], waiting = new int[n + 1];
        java.util.Arrays.fill(head, -1);
        for (int k = 0; k < rules.length; k++) {
            link[k] = head[rules[k][0]];
            head[rules[k][0]] = k;
            waiting[rules[k][1]]++;
        }
        int[] order = new int[n], low = new int[n + 1], high = new int[n + 1];
        int size = 0;
        for (int j = 1; j <= n; j++) {
            if (waiting[j] == 0) order[size++] = j;
            low[j] = heat[j] == 1 ? 0 : 1;
            high[j] = heat[j] == 2 ? 0 : 1;
        }
        for (int at = 0; at < size; at++) {
            int job = order[at];
            for (int k = head[job]; k >= 0; k = link[k]) {
                int nxt = rules[k][1];
                int step = heat[job] == heat[nxt] ? 0 : 1;
                low[nxt] = Math.max(low[nxt], low[job] + step);  // viz: push
                high[nxt] = Math.max(high[nxt], high[job] + step);
                if (--waiting[nxt] == 0) order[size++] = nxt;
            }
        }
        if (size < n) return -1;
        int a = 0, b = 0;
        for (int j = 1; j <= n; j++) {
            a = Math.max(a, low[j]);
            b = Math.max(b, high[j]);
        }
        return Math.min(a, b);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] heat = new int[n + 1];
        for (int i = 1; i <= n; i++) heat[i] = in.nextInt();
        int[][] rules = new int[m][2];
        for (int k = 0; k < m; k++) {
            rules[k][0] = in.nextInt();
            rules[k][1] = in.nextInt();
        }
        System.out.println(fewestChanges(n, heat, rules));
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
