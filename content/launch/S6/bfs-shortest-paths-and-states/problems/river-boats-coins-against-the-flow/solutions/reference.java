import java.io.*;
import java.util.*;

public class Main {
    // channel i flows from a[i] to b[i]. Return the fewest coins, or -1.
    static int fewestCoins(int n, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = b[i]; next[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
            to[2 * i + 1] = a[i]; next[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
        }
        int[] d = new int[n + 1];
        Arrays.fill(d, -1);
        d[1] = 0;
        ArrayDeque<Integer> line = new ArrayDeque<>();
        line.add(1);
        while (!line.isEmpty()) {
            int u = line.pollFirst();
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = to[e], w = e & 1;
                if (d[v] < 0 || d[u] + w < d[v]) {
                    d[v] = d[u] + w;  // viz: relax
                    if (w == 1) line.addLast(v);
                    else line.addFirst(v);
                }
            }
        }
        return d[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(fewestCoins(n, a, b));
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
