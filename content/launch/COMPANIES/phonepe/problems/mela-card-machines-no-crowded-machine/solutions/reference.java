import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and value[i] for stall i (index 0 unused). Return {total, machines}.
    static long[] placeMachines(int n, int[] parent, int[] value) {
        long[] offT = new long[n + 1], offC = new long[n + 1], onT = new long[n + 1], onC = new long[n + 1];
        long[] gainT = new long[n + 1], gainC = new long[n + 1];
        Arrays.fill(gainT, Long.MIN_VALUE);
        for (int i = 1; i <= n; i++) {
            onT[i] = value[i];
            onC[i] = -1;
        }
        for (int v = n; v >= 1; v--) {
            long bt = offT[v], bc = offC[v];
            if (onT[v] > bt || (onT[v] == bt && onC[v] > bc)) {
                bt = onT[v];
                bc = onC[v];
            }
            if (gainT[v] != Long.MIN_VALUE) {
                long pt = onT[v] + gainT[v], pc = onC[v] + gainC[v];
                if (pt > bt || (pt == bt && pc > bc)) {
                    bt = pt;
                    bc = pc;
                }
            }
            long total = bt;  // viz: stall
            if (v == 1) return new long[] {total, -bc};
            int p = parent[v];
            long st = onT[v] - offT[v], sc = onC[v] - offC[v];
            onT[p] += offT[v];
            onC[p] += offC[v];
            offT[p] += bt;
            offC[p] += bc;
            if (st > gainT[p] || (st == gainT[p] && sc > gainC[p])) {
                gainT[p] = st;
                gainC[p] = sc;
            }
        }
        return new long[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] value = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) value[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        long[] answer = placeMachines(n, parent, value);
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
