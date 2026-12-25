import java.io.*;
import java.util.*;

public class Main {
    static int nextFree(int[] nxt, int x) {
        while (nxt[x] != x) {
            nxt[x] = nxt[nxt[x]];
            x = nxt[x];
        }
        return x;
    }
    
    // fills order with the finish order and returns the size of every search tree
    static List<Integer> searchAll(int n, int[][] bad, int[] roots, int[] order) {
        int[] nxt = new int[n + 2], ptr = new int[n + 1], stack = new int[n + 1];
        for (int i = 0; i < n + 2; i++) nxt[i] = i;
        Arrays.fill(ptr, 1);
        List<Integer> sizes = new ArrayList<>();
        int done = 0;
        for (int s : roots) {
            if (nextFree(nxt, s) != s) continue;
            nxt[s] = s + 1;
            int top = 0, before = done;
            stack[top++] = s;
            while (top > 0) {
                int u = stack[top - 1];
                int v = nextFree(nxt, ptr[u]);
                if (v > n) {
                    order[done++] = u;  // viz: finish
                    top--;
                    continue;
                }
                ptr[u] = v + 1;
                if (Arrays.binarySearch(bad[u], v) < 0) {
                    nxt[v] = v + 1;  // viz: take
                    stack[top++] = v;
                }
            }
            sizes.add(done - before);
        }
        return sizes;
    }
    
    static int[][] lists(int n, int[][] pairs, int from) {
        int[] count = new int[n + 1];
        for (int[] p : pairs) count[p[from]]++;
        int[][] out = new int[n + 1][];
        for (int i = 0; i <= n; i++) out[i] = new int[count[i]];
        for (int[] p : pairs) out[p[from]][--count[p[from]]] = p[1 - from];
        for (int[] row : out) Arrays.sort(row);
        return out;
    }
    
    // blocked holds pairs {u, v}: village v cannot hear u. Return {parties, heralds, biggest}.
    static int[] hornGroups(int n, int[][] blocked) {
        int[] roots = new int[n], order = new int[n], second = new int[n];
        for (int i = 0; i < n; i++) roots[i] = i + 1;
        searchAll(n, lists(n, blocked, 0), roots, order);
        for (int i = 0; i < n; i++) roots[i] = order[n - 1 - i];
        List<Integer> parties = searchAll(n, lists(n, blocked, 1), roots, second);
        int[] reached = new int[n];
        int count = searchAll(n, lists(n, blocked, 0), new int[] {order[n - 1]}, reached).get(0);
        int biggest = 0;
        for (int size : parties) biggest = Math.max(biggest, size);
        return new int[] {parties.size(), count == n ? parties.get(0) : 0, biggest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] blocked = new int[m][2];
        for (int i = 0; i < m; i++) {
            blocked[i][0] = in.nextInt();
            blocked[i][1] = in.nextInt();
        }
        int[] a = hornGroups(n, blocked);
        System.out.println(a[0] + " " + a[1] + " " + a[2]);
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
