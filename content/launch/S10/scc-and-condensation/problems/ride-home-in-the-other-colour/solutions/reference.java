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
    // Ropeway i goes from from[i] to to[i]. Return the number of lucky villages.
    static int oddHomes(int n, int[] from, int[] to) {
        int m = from.length;
        int[] comp = new int[n + 1];
        int total = makeGroups(n, m, from, to, comp);
        int[] head = new int[n + 1], next = new int[m], colour = new int[n + 1], todo = new int[n + 1], size = new int[total];
        Arrays.fill(head, -1);
        Arrays.fill(colour, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[from[i]];
            head[from[i]] = i;
        }
        for (int start = 1; start <= n; start++) {
            size[comp[start]]++;
            if (colour[start] >= 0) continue;
            colour[start] = 0;
            int depth = 0;
            todo[depth++] = start;
            while (depth > 0) {
                int u = todo[--depth];
                for (int e = head[u]; e >= 0; e = next[e]) {
                    int v = to[e];
                    if (comp[v] == comp[u] && colour[v] < 0) {
                        colour[v] = 1 - colour[u];
                        todo[depth++] = v;
                    }
                }
            }
        }
        boolean[] lucky = new boolean[total];
        for (int i = 0; i < m; i++) {
            int u = from[i], v = to[i];
            if (comp[u] == comp[v]) {
                lucky[comp[u]] |= colour[u] == colour[v];  // viz: road
            }
        }
        int answer = 0;
        for (int c = 0; c < total; c++)
            if (lucky[c]) answer += size[c];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] from = new int[m], to = new int[m];
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        System.out.println(oddHomes(n, from, to));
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
