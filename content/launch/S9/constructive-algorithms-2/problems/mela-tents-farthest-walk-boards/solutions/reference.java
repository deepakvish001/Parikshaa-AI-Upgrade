import java.io.*;
import java.util.*;

public class Main {
    // e[i] is the board of tent i+1. Return the paths as {tent, tent}, or null.
    static List<int[]> campPaths(int n, int[] e) {
        int top = 0;
        for (int x : e) top = Math.max(top, x);
        int mid = (top + 1) / 2;
        if (top >= n) return null;
        List<List<Integer>> withNumber = new ArrayList<>();
        for (int v = 0; v <= top; v++) withNumber.add(new ArrayList<>());
        for (int i = 0; i < n; i++) withNumber.get(e[i]).add(i + 1);
        for (int v = 0; v <= top; v++) {
            int have = withNumber.get(v).size();
            if (v < mid && have > 0) return null;
            if (v == mid && have != 1 + top % 2) return null;
            if (v > mid && have < 2) return null;
        }
        int[] path = new int[top + 1];
        for (int i = 0; i <= top; i++) {
            List<Integer> bucket = withNumber.get(Math.max(i, top - i));
            path[i] = bucket.remove(bucket.size() - 1);  // viz: path
        }
        List<int[]> edges = new ArrayList<>();
        for (int i = 0; i < top; i++) edges.add(new int[] {path[i], path[i + 1]});
        for (int v = mid + 1; v <= top; v++) {
            for (int tent : withNumber.get(v)) {
                edges.add(new int[] {path[v - 1], tent});  // viz: hang
            }
        }
        return edges;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] e = new int[n];
        for (int i = 0; i < n; i++) e[i] = in.nextInt();
        List<int[]> edges = campPaths(n, e);
        if (edges == null) {
            System.out.println("NO");
            return;
        }
        StringBuilder sb = new StringBuilder("YES\n");
        for (int[] edge : edges) sb.append(edge[0]).append(' ').append(edge[1]).append('\n');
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
