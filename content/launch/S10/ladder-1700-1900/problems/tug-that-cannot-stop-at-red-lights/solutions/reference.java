import java.io.*;
import java.util.*;

public class Main {
    // p[i-1] and bay[i-1] belong to junction i. Taxiway i joins a[i] and b[i].
    static int earliestMinute(int n, int[] p, int[] bay, int[] a, int[] b) {
        ArrayList<ArrayList<Integer>> adj = new ArrayList<>();
        for (int u = 0; u < n; u++) adj.add(new ArrayList<>());
        for (int i = 0; i < a.length; i++) {
            adj.get(a[i] - 1).add(b[i] - 1);
            adj.get(b[i] - 1).add(a[i] - 1);
        }
        for (int u = 0; u < n; u++)
            if (bay[u] == 1) adj.get(u).add(u);
        boolean[] seen = new boolean[60 * n];
        seen[0] = true;
        int[] front = new int[n], after = new int[n];
        int size = 1;
        for (int minute = 0; size > 0; minute++) {
            int phase = (minute + 1) % 60, count = 0;
            for (int k = 0; k < size; k++) {  // viz: visit
                for (int v : adj.get(front[k])) {
                    if ((p[v] != 0 && phase % p[v] == p[v] - 1) || seen[phase * n + v]) continue;
                    if (v == n - 1) return minute + 1;
                    seen[phase * n + v] = true;
                    after[count++] = v;
                }
            }
            int[] swap = front;
            front = after;
            after = swap;
            size = count;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] p = new int[n], bay = new int[n], a = new int[m], b = new int[m];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        for (int i = 0; i < n; i++) bay[i] = in.nextInt();
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(earliestMinute(n, p, bay, a, b));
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
