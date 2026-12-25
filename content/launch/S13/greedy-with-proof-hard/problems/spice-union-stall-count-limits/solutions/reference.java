import java.io.*;
import java.util.*;

public class Main {
    static final long NO_PLAN = -1000000000000000000L;

    // A leftist heap over the offices, smallest key on top.
    static class Heap {
        final int[] key, left, right, dist;

        Heap(int[] gain, int sign) {
            int size = gain.length;
            key = new int[size];
            left = new int[size];
            right = new int[size];
            dist = new int[size];
            for (int v = 1; v < size; v++) {
                key[v] = sign * gain[v];
                dist[v] = 1;
            }
        }

        int join(int x, int y) {
            if (x == 0 || y == 0) return x + y;
            if (key[y] < key[x]) {
                int swap = x;
                x = y;
                y = swap;
            }
            int b = join(right[x], y), a = left[x];
            boolean turn = dist[a] < dist[b];
            left[x] = turn ? b : a;
            right[x] = turn ? a : b;
            dist[x] = dist[right[x]] + 1;
            return x;
        }

        int withoutTop(int x) {
            return join(left[x], right[x]);
        }
    }

    // All arrays are 1-based (index 0 is not used). Return the total or NO_PLAN.
    static long bestStalls(int n, int[] parent, int[] gain, int[] lo, int[] hi) {
        Heap small = new Heap(gain, 1), large = new Heap(gain, -1);
        int[] low = new int[n + 1], high = new int[n + 1], least = new int[n + 1], most = new int[n + 1];
        boolean[] gone = new boolean[n + 1];
        long fixed = 0;
        for (int v = n; v >= 1; v--) {
            int smallest = small.join(low[v], v), largest = large.join(high[v], v);
            most[v]++;
            if (lo[v] > most[v] || hi[v] < least[v]) return NO_PLAN;
            while (most[v] > hi[v]) {
                int x = smallest;
                smallest = small.withoutTop(x);
                if (gone[x]) continue;
                gone[x] = true;
                most[v]--;
            }
            while (least[v] < lo[v]) {
                int x = largest;
                largest = large.withoutTop(x);
                if (gone[x]) continue;
                gone[x] = true;
                fixed += gain[x];
                least[v]++;
            }
            int up = parent[v];
            most[up] += most[v];
            low[up] = small.join(low[up], smallest);
            high[up] = large.join(high[up], largest);
            least[up] += least[v];  // viz: office
        }
        for (int v = 1; v <= n; v++) if (!gone[v] && gain[v] > 0) fixed += gain[v];
        return fixed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] parent = new int[n + 1], gain = new int[n + 1], lo = new int[n + 1], hi = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        for (int v = 1; v <= n; v++) gain[v] = in.nextInt();
        Arrays.fill(hi, n);
        for (int j = 0; j < m; j++) {
            int v = in.nextInt();
            lo[v] = in.nextInt();
            hi[v] = in.nextInt();
        }
        long best = bestStalls(n, parent, gain, lo, hi);
        System.out.println(best == NO_PLAN ? "IMPOSSIBLE" : String.valueOf(best));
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
