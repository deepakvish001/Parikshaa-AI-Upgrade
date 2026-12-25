import java.io.*;
import java.util.*;

public class Main {
    static int[] order, up, tin;

    // depth-first walk without recursion
    static void walk(int n, int[] a, int[] b, int root) {
        int m = a.length;
        int[] start = new int[n + 2];
        for (int i = 0; i < m; i++) {
            start[a[i]]++;
            start[b[i]]++;
        }
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        int[] near = new int[2 * m];
        for (int i = m - 1; i >= 0; i--) {
            near[--start[a[i]]] = b[i];
            near[--start[b[i]]] = a[i];
        }
        int[] pos = start.clone();
        int[] stack = new int[n + 1];
        order = new int[n];
        up = new int[n + 1];
        tin = new int[n + 1];
        int seen = 0, top = 0;
        order[seen++] = root;
        tin[root] = seen;
        stack[top++] = root;
        while (top > 0) {
            int v = stack[top - 1];
            if (pos[v] == start[v + 1]) {
                top--;
                continue;
            }
            int x = near[pos[v]++];
            if (tin[x] != 0) continue;
            order[seen++] = x;
            tin[x] = seen;
            up[x] = v;
            stack[top++] = x;
        }
    }

    // w[1..n] are the people, road i joins a[i] and b[i]. Return the smallest difference or -1.
    static int fairestSplit(int n, int[] w, int[] a, int[] b) {
        walk(n, a, b, 1);
        int m = a.length, count = 0;
        SplittableRandom rng = new SplittableRandom(2026);
        long[] code = new long[n + 1];
        int[] crowd = w.clone();
        long[][] cuts = new long[m][];
        for (int i = 0; i < m; i++) {
            if (up[a[i]] == b[i] || up[b[i]] == a[i]) continue;
            long x = rng.nextLong();
            code[a[i]] ^= x;
            code[b[i]] ^= x;
            cuts[count++] = new long[] {x, 0};
        }
        for (int i = n - 1; i > 0; i--) {
            int v = order[i], p = up[v];
            code[p] ^= code[v];
            crowd[p] += crowd[v];
            cuts[count++] = new long[] {code[v], crowd[v]};
        }
        Arrays.sort(cuts, (x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
        long total = crowd[1], best = total;
        int i = 0;
        for (int j = 0; j < m; j++) {
            long people = cuts[j][1], gap = total;
            if (cuts[j][0] == 0) {
                gap = Math.abs(total - 2 * people);
            } else {
                if (cuts[i][0] != cuts[j][0]) i = j;
                while (i + 1 < j && 2 * (people - cuts[i + 1][1]) >= total) i++;
                for (int q = i; q <= i + 1 && q < j; q++) gap = Math.min(gap, Math.abs(total - 2 * (people - cuts[q][1])));
            }
            best = Math.min(best, gap);  // viz: road
        }
        return best < total ? (int) best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] w = new int[n + 1], a = new int[m], b = new int[m];
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(fairestSplit(n, w, a, b));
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
