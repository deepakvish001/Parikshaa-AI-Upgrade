import java.io.*;
import java.util.*;

public class Main {
    // Road i joins u[i] and v[i], strength w[i]. Return n - 1 answers.
    static long[] bestWithRoad(int n, int[] u, int[] v, int[] w) {
        int[] head = new int[n + 1], nxt = new int[2 * n], par = new int[n + 1], road = new int[n + 1], order = new int[n];
        Arrays.fill(head, -1);
        for (int i = 0; i < n - 1; i++) {
            nxt[2 * i] = head[u[i]];
            head[u[i]] = 2 * i;
            nxt[2 * i + 1] = head[v[i]];
            head[v[i]] = 2 * i + 1;
        }
        order[0] = 1;
        int size = 1;
        for (int k = 0; k < size; k++) {
            int x = order[k];
            for (int a = head[x]; a >= 0; a = nxt[a]) {
                int i = a / 2;
                int y = a % 2 == 1 ? u[i] : v[i];
                if (y != par[x]) {
                    par[y] = x;
                    road[y] = i;
                    order[size++] = y;
                }
            }
        }
        long[] free = new long[n + 1], full = new long[n + 1], top = new long[n + 1];
        long[] second = new long[n + 1], gain = new long[n + 1];
        for (int k = n - 1; k > 0; k--) {
            int x = order[k], p = par[x];
            full[x] = free[x] + top[x];
            gain[x] = w[road[x]] + free[x] - full[x];
            free[p] += full[x];
            if (gain[x] > top[p]) {
                second[p] = top[p];
                top[p] = gain[x];
            } else if (gain[x] > second[p]) {
                second[p] = gain[x];
            }
        }
        long[] above = new long[n + 1], aboveGain = new long[n + 1], answers = new long[n - 1];
        for (int k = 1; k < n; k++) {
            int x = order[k], p = par[x];
            long rest = free[p] + above[p] - full[x];
            long other = gain[x] == top[p] ? second[p] : top[p];
            above[x] = rest + Math.max(other, aboveGain[p]);
            aboveGain[x] = w[road[x]] + rest - above[x];
            answers[road[x]] = w[road[x]] + free[x] + rest;  // viz: road
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], w = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        long[] answers = bestWithRoad(n, u, v, w);
        StringBuilder text = new StringBuilder();
        for (long x : answers) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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
