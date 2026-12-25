import java.io.*;
import java.util.*;

public class Main {
    // to, w, b are for transformers 1..n. Return {lines, stop} for every test (ss[t], es[t]).
    static long[][] runPulses(int n, int[] to, int[] w, int[] b, int[] ss, long[] es) {
        int[] waiting = new int[n + 1];
        int[] order = new int[n];
        int size = 0;
        for (int i = 1; i <= n; i++) waiting[to[i]]++;
        for (int i = 1; i <= n; i++)
            if (waiting[i] == 0) order[size++] = i;
        for (int head = 0; head < size; head++) {
            int up = to[order[head]];
            if (--waiting[up] == 0) order[size++] = up;
        }
        int[] loopLen = new int[n + 1], reach = new int[n + 1];
        long[] loopCost = new long[n + 1];
        for (int s = 1; s <= n; s++) {
            if (waiting[s] == 0 || loopLen[s] > 0) continue;
            int len = 1;
            long cost = w[s];
            for (int x = to[s]; x != s; x = to[x]) {
                len++;
                cost += w[x];
            }
            int x = s;
            for (int i = 0; i < len; i++, x = to[x]) {
                loopLen[x] = reach[x] = len;
                loopCost[x] = cost;
            }
        }
        for (int i = size - 1; i >= 0; i--) {
            int v = order[i], up = to[v];
            reach[v] = reach[up] + 1;
            loopLen[v] = loopLen[up];
            loopCost[v] = loopCost[up];
        }
        int L = 15;
        int[][] nxt = new int[L][n + 1], total = new int[L][n + 1], peak = new int[L][n + 1], spend = new int[L][n + 1];
        for (int i = 1; i <= n; i++) {
            nxt[0][i] = to[i];
            total[0][i] = peak[0][i] = w[i] - b[i];
            spend[0][i] = w[i];
        }
        for (int j = 1; j < L; j++)
            for (int i = 1; i <= n; i++) {
                int p = nxt[j - 1][i];
                nxt[j][i] = nxt[j - 1][p];
                total[j][i] = total[j - 1][i] + total[j - 1][p];
                peak[j][i] = Math.max(peak[j - 1][i], total[j - 1][i] + peak[j - 1][p]);
                spend[j][i] = spend[j - 1][i] + spend[j - 1][p];
            }
        long[][] answer = new long[ss.length][];
        for (int t = 0; t < ss.length; t++) {
            int s = ss[t], x = s;
            long e = es[t], used = 0, steps = 0;
            for (int j = L - 1; j >= 0; j--) {
                if (steps + (1 << j) <= reach[s] && used + peak[j][x] <= e) {
                    used += total[j][x];
                    steps += 1 << j;  // viz: jump
                    x = nxt[j][x];
                }
            }
            if (steps == reach[s]) {
                long left = e - used;
                long laps = left / loopCost[s];  // viz: laps
                left -= laps * loopCost[s];
                steps += laps * loopLen[s];
                for (int j = L - 1; j >= 0; j--) {
                    if (spend[j][x] <= left) {
                        left -= spend[j][x];
                        steps += 1 << j;  // viz: walk
                        x = nxt[j][x];
                    }
                }
            }
            answer[t] = new long[] {steps, x};
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] to = new int[n + 1], w = new int[n + 1], b = new int[n + 1], ss = new int[q];
        long[] es = new long[q];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        for (int i = 1; i <= n; i++) b[i] = in.nextInt();
        for (int t = 0; t < q; t++) {
            ss[t] = in.nextInt();
            es[t] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long[] r : runPulses(n, to, w, b, ss, es)) out.append(r[0]).append(' ').append(r[1]).append('\n');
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
