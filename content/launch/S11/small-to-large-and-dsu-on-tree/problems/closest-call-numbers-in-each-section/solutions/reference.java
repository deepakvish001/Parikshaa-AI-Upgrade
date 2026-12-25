import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and num[i] are for sections 1..n (index 0 unused). Return {d, k} for each of 1..n.
    static int[][] closestPairs(int n, int[] parent, int[] num) {
        @SuppressWarnings("unchecked")
        TreeSet<Integer>[] bag = new TreeSet[n + 1];
        for (int v = 0; v <= n; v++) bag[v] = new TreeSet<>();
        int[] gap = new int[n + 1];
        Arrays.fill(gap, Integer.MAX_VALUE);
        int[] times = new int[n + 1];
        int[][] answer = new int[n][2];
        for (int v = n; v >= 1; v--) {
            pour(bag[v], gap, times, v, num[v]);
            if (times[v] > 0) {
                answer[v - 1][0] = gap[v];
                answer[v - 1][1] = times[v];
            }
            if (v == 1) break;
            int p = parent[v];
            if (bag[v].size() > bag[p].size()) {
                TreeSet<Integer> s = bag[v];
                bag[v] = bag[p];
                bag[p] = s;
                int t = gap[v];
                gap[v] = gap[p];
                gap[p] = t;
                t = times[v];
                times[v] = times[p];
                times[p] = t;
            }
            for (int x : bag[v]) pour(bag[p], gap, times, p, x);
            bag[v] = null;
        }
        return answer;
    }
    static void pour(TreeSet<Integer> s, int[] gap, int[] times, int v, int x) {
        Integer above = s.higher(x);
        Integer below = s.lower(x);
        if (above != null) look(gap, times, v, above - x);
        if (below != null) look(gap, times, v, x - below);
        s.add(x);  // viz: pour
    }

    static void look(int[] gap, int[] times, int v, int g) {
        if (g < gap[v]) {
            gap[v] = g;
            times[v] = 1;  // viz: closer
        } else if (g == gap[v]) {
            times[v]++;  // viz: again
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        int[] num = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) num[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] a : closestPairs(n, parent, num)) out.append(a[0]).append(' ').append(a[1]).append('\n');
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
