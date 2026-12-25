import java.io.*;
import java.util.*;

public class Main {
    // d[i] is the degree of lighthouse i+1. Return the cables as {u, v} pairs, or an empty list when impossible.
    static List<int[]> cableTree(int[] d, int D) {
        int n = d.length;
        List<int[]> cables = new ArrayList<>();
        long total = 0;
        for (int x : d) total += x;
        if (total != 2L * n - 2) return cables;
        if (n == 2) {
            if (D == 1) cables.add(new int[] {1, 2});
            return cables;
        }
        List<Integer> inner = new ArrayList<>(), leaves = new ArrayList<>();
        for (int i = 1; i <= n; i++) (d[i - 1] > 1 ? inner : leaves).add(i);
        inner.sort((a, b) -> d[b - 1] - d[a - 1]);
        if (D < 2 || D > inner.size() + 1) return cables;
        List<Integer> places = new ArrayList<>();
        for (int p = 1; p < D; p++) places.add(p);
        places.sort((a, b) -> Math.min(b, D - b) - Math.min(a, D - a));
        int[] path = new int[D];
        for (int i = 0; i < D - 1; i++) path[places.get(i)] = inner.get(i);
        for (int p = 1; p + 1 < D; p++) cables.add(new int[] {path[p], path[p + 1]});
        List<Deque<Integer>> free = new ArrayList<>();
        for (int i = 0; i < D; i++) free.add(new ArrayDeque<>());
        for (int p = 1; p < D; p++) {
            int v = path[p], sockets = d[v - 1] - (p > 1 ? 1 : 0) - (p < D - 1 ? 1 : 0);
            for (int k = 0; k < sockets; k++) free.get(Math.min(p, D - p) - 1).push(v);
        }
        int room = D - 1;
        for (int i = D - 1; i < inner.size(); i++) {
            int v = inner.get(i);
            while (room > 0 && free.get(room).isEmpty()) room--;
            if (room == 0) return new ArrayList<>();
            cables.add(new int[] {free.get(room).pop(), v});
            for (int k = 1; k < d[v - 1]; k++) free.get(room - 1).push(v);
        }
        int next = 0;
        for (Deque<Integer> row : free)
            for (int v : row) cables.add(new int[] {v, leaves.get(next++)});  // viz: hang
        return cables;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), D = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        List<int[]> cables = cableTree(d, D);
        if (cables.isEmpty()) {
            System.out.println("NO");
            return;
        }
        StringBuilder out = new StringBuilder("YES\n");
        for (int[] c : cables) out.append(c[0]).append(' ').append(c[1]).append('\n');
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
