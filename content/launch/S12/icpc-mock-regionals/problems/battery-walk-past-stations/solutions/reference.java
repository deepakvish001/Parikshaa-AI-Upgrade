import java.io.*;
import java.util.*;

public class Main {
    static long[] total, cap, need;
    static final long INF = 1_000_000_000_000_000_000L;

    static void join(int node) {
        int l = 2 * node, r = l + 1;
        total[node] = total[l] + total[r];
        cap[node] = Math.min(cap[l] + total[r], cap[r]);
        need[node] = cap[l] >= need[r] ? Math.max(need[l], need[r] - total[l]) : INF;
    }

    // events[j] = {kind, first, second, x}. Append the answers of kind 2 to out.
    static void walkStations(long[] a, long C, long[][] events, StringBuilder out) {
        int size = 1;
        while (size < a.length) size *= 2;
        total = new long[2 * size];
        cap = new long[2 * size];
        need = new long[2 * size];
        Arrays.fill(cap, INF);
        for (int i = 0; i < a.length; i++) {
            total[size + i] = a[i];
            cap[size + i] = C;
            need[size + i] = Math.max(0, -a[i]);
        }
        for (int node = size - 1; node > 0; node--) join(node);
        int[] first = new int[64], last = new int[64];
        for (long[] e : events) {
            if (e[0] == 1) {
                int node = size + (int) e[1] - 1;
                total[node] = e[2];
                need[node] = Math.max(0, -e[2]);
                for (node /= 2; node > 0; node /= 2) join(node);
                continue;
            }
            int f = 0, g = 0;
            for (int lo = size + (int) e[1] - 1, hi = size + (int) e[2]; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) first[f++] = lo++;
                if ((hi & 1) == 1) last[g++] = --hi;
            }
            while (g > 0) first[f++] = last[--g];
            long x = e[3];
            for (int k = 0; k < f; k++) {
                int node = first[k];
                if (x >= need[node]) {
                    x = Math.min(x + total[node], cap[node]);  // viz: block
                    continue;
                }
                while (node < size) {
                    node *= 2;
                    if (x >= need[node]) {
                        x = Math.min(x + total[node], cap[node]);
                        node++;
                    }
                }
                x = -(node - size + 1);  // viz: stop
                break;
            }
            out.append(x).append('\n');
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long C = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[][] events = new long[q][4];
        for (long[] e : events) {
            for (int j = 0; j < 3; j++) e[j] = in.nextLong();
            if (e[0] == 2) e[3] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        walkStations(a, C, events, out);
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
