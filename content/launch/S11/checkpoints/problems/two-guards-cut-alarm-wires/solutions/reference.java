import java.io.*;
import java.util.*;

public class Main {
    static int winningCuts(int n, int[] u, int[] v) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        int m = 0;
        Arrays.fill(head, -1);
        for (int i = 0; i < n - 1; i++) {
            to[m] = v[i]; next[m] = head[u[i]]; head[u[i]] = m++;
            to[m] = u[i]; next[m] = head[v[i]]; head[v[i]] = m++;
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int box = order[i];
            for (int e = head[box]; e >= 0; e = next[e])
                if (to[e] != parent[box]) {
                    parent[to[e]] = box;
                    order[size++] = to[e];
                }
        }
        int[] value = new int[n + 1], need = new int[n + 1];
        Arrays.fill(need, -1);
        for (int i = n - 1; i > 0; i--) value[parent[order[i]]] ^= value[order[i]] + 1;  // viz: up
        need[1] = 0;
        int total = 0;
        for (int i = 1; i < n; i++) {
            int box = order[i], top = parent[box];
            if (need[top] < 0) continue;
            int rest = value[top] ^ (value[box] + 1);
            if (rest == need[top]) total++;  // viz: cut
            need[box] = (need[top] ^ rest) - 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(winningCuts(n, u, v));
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
