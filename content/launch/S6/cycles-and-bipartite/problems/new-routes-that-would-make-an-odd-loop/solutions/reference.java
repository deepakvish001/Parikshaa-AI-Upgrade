import java.io.*;
import java.util.*;

public class Main {
    static long badNewRoutes(int n, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0, e = 0; i < m; i++) {
            to[e] = b[i];
            next[e] = head[a[i]];
            head[a[i]] = e++;
            to[e] = a[i];
            next[e] = head[b[i]];
            head[b[i]] = e++;
        }
        int[] side = new int[n + 1], group = new int[n];
        Arrays.fill(side, -1);
        long total = 0;
        for (int start = 1; start <= n; start++) {
            if (side[start] != -1) continue;
            side[start] = 0;
            int size = 0;
            long ones = 0;
            group[size++] = start;
            for (int i = 0; i < size; i++) {
                int u = group[i];
                for (int e = head[u]; e >= 0; e = next[e]) {
                    int v = to[e];
                    if (side[v] == -1) {
                        side[v] = 1 - side[u];
                        ones += side[v];  // viz: paint
                        group[size++] = v;
                    } else if (side[v] == side[u]) {
                        return -1;
                    }
                }
            }
            long zeros = size - ones;
            total += zeros * (zeros - 1) / 2 + ones * (ones - 1) / 2;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(badNewRoutes(n, a, b));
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
