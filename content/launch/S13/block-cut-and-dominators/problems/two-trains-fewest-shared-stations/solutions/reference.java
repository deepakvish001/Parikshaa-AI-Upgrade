import java.io.*;
import java.util.*;

public class Main {
    static int[] gate, depth, jump;

    static int meet(int a, int b) {
        if (depth[a] < depth[b]) {
            int t = a;
            a = b;
            b = t;
        }
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : gate[a];
        while (a != b) {
            if (jump[a] != jump[b]) {
                a = jump[a];
                b = jump[b];
            } else {
                a = gate[a];
                b = gate[b];
            }
        }
        return a;
    }

    // link i goes from u[i] to v[i]. Return the sum over all pairs.
    static long sharedStations(int n, int[] u, int[] v) {
        int m = u.length;
        int[] start = new int[n + 2], waiting = new int[n + 1], out = new int[m];
        for (int i = 0; i < m; i++) {
            start[u[i]]++;
            waiting[v[i]]++;
        }
        for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
        for (int i = m - 1; i >= 0; i--) out[--start[u[i]]] = v[i];
        gate = new int[n + 1];
        depth = new int[n + 1];
        jump = new int[n + 1];
        Arrays.fill(jump, 1);
        int[] order = new int[n];
        int found = 0;
        order[found++] = 1;
        for (int i = 0; i < found; i++) {
            int s = order[i];
            if (s != 1) {
                int p = gate[s], q = jump[p];
                depth[s] = depth[p] + 1;  // viz: gate
                jump[s] = depth[p] - depth[q] == depth[q] - depth[jump[q]] ? jump[q] : p;
            }
            for (int j = start[s]; j < start[s + 1]; j++) {
                int x = out[j];
                gate[x] = gate[x] == 0 ? s : meet(gate[x], s);
                if (--waiting[x] == 0) order[found++] = x;
            }
        }
        long[] size = new long[n + 1];
        Arrays.fill(size, 1);
        long total = 0;
        for (int i = n - 1; i > 0; i--) {
            int s = order[i];
            size[gate[s]] += size[s];
            total += size[s] * (size[s] - 1) / 2;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(sharedStations(n, u, v));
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
