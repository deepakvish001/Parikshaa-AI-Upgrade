import java.io.*;
import java.util.*;

public class Main {
    static long[] total, best;

    static void pull(int v) {
        total[v] = total[2 * v] + total[2 * v + 1];
        best[v] = Math.max(best[2 * v], total[2 * v] + best[2 * v + 1]);
    }

    // events[k] is {1, i, v} or {2, l, c}. Return the answer of every event of type 2.
    static List<Integer> firstFullSlot(int n, int[] change, int[][] events) {
        int size = 1;
        while (size < n) size *= 2;
        total = new long[2 * size];
        best = new long[2 * size];
        for (int i = 0; i < n; i++) total[size + i] = best[size + i] = change[i];
        for (int v = size - 1; v > 0; v--) pull(v);
        List<Integer> out = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) {
                int v = size + e[1] - 1;
                total[v] = best[v] = e[2];  // viz: fix
                for (v /= 2; v > 0; v /= 2) pull(v);
                continue;
            }
            int node = e[1] - 1 + size, answer = -1;
            long acc = 0, c = e[2];
            while (true) {
                while (node % 2 == 0) node /= 2;
                if (acc + best[node] >= c) {
                    while (node < size) {
                        node *= 2;
                        if (acc + best[node] < c) {
                            acc += total[node];
                            node++;
                        }
                    }
                    answer = node - size + 1;  // viz: found
                    break;
                }
                acc += total[node];  // viz: skip
                node++;
                if ((node & (node - 1)) == 0) break;
            }
            out.add(answer);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] change = new int[n];
        for (int i = 0; i < n; i++) change[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : firstFullSlot(n, change, events)) sb.append(x).append('\n');
        System.out.print(sb);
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
