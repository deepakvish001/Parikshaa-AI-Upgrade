import java.io.*;
import java.util.*;

public class Main {
    // Tarjan without recursion. A road between two groups goes from the larger number to the smaller.
    static int makeGroups(int n, int m, int[] from, int[] to, int[] comp) {
        int[] head = new int[n + 1], next = new int[m], seen = new int[n + 1], low = new int[n + 1];
        int[] work = new int[n + 1], held = new int[n + 1];
        Arrays.fill(head, -1);
        Arrays.fill(comp, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[from[i]];
            head[from[i]] = i;
        }
        int timer = 0, total = 0, depth = 0, size = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start] != 0) continue;
            seen[start] = low[start] = ++timer;
            held[size++] = start;
            work[depth++] = start;
            while (depth > 0) {
                int u = work[depth - 1];
                if (head[u] >= 0) {
                    int v = to[head[u]];
                    head[u] = next[head[u]];
                    if (seen[v] == 0) {
                        seen[v] = low[v] = ++timer;
                        held[size++] = v;
                        work[depth++] = v;
                    } else if (comp[v] < 0 && seen[v] < low[u]) {
                        low[u] = seen[v];
                    }
                } else {
                    depth--;
                    if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
                    if (low[u] == seen[u]) {
                        int x;
                        do {
                            x = held[--size];
                            comp[x] = total;
                        } while (x != u);
                        total++;
                    }
                }
            }
        }
        return total;
    }
    // Road i goes from from[i] to to[i]. Return {phones, total}.
    static long[] warningPlan(int n, int[] cost, int[] radio, int[] from, int[] to) {
        int m = from.length;
        int[] comp = new int[n + 1];
        int totalGroups = makeGroups(n, m, from, to, comp);
        boolean[] fed = new boolean[totalGroups], heard = new boolean[totalGroups];
        int[] cheap = new int[totalGroups];
        Arrays.fill(cheap, 1000000000);
        for (int i = 0; i < m; i++)
            if (comp[from[i]] != comp[to[i]]) fed[comp[to[i]]] = true;
        for (int x = 1; x <= n; x++) {
            int c = comp[x];
            cheap[c] = Math.min(cheap[c], cost[x]);
            if (radio[x] == 1) heard[c] = true;
        }
        long phones = 0, total = 0;
        for (int c = 0; c < totalGroups; c++) {
            if (!fed[c] && !heard[c]) {  // viz: group
                phones++;
                total += cheap[c];
            }
        }
        return new long[] {phones, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] cost = new int[n + 1], radio = new int[n + 1], from = new int[m], to = new int[m];
        for (int i = 1; i <= n; i++) cost[i] = in.nextInt();
        for (int i = 1; i <= n; i++) radio[i] = in.nextInt();
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        long[] answer = warningPlan(n, cost, radio, from, to);
        System.out.println(answer[0] + " " + answer[1]);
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
