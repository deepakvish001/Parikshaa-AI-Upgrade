import java.io.*;
import java.util.*;

public class Main {
    // Return the chambers the ant cannot reach from s, in increasing order.
    static List<Integer> unreachedChambers(int n, int[] u, int[] v, int s) {
        List<List<Integer>> tunnel = new ArrayList<>();
        for (int i = 0; i <= n; i++) tunnel.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            tunnel.get(u[i]).add(v[i]);
            tunnel.get(v[i]).add(u[i]);
        }
        boolean[] seen = new boolean[n + 1];
        int[] todo = new int[n + 1];
        int top = 0;
        seen[s] = true;
        todo[top++] = s;
        while (top > 0) {
            int x = todo[--top];  // viz: visit
            for (int y : tunnel.get(x))
                if (!seen[y]) {
                    seen[y] = true;
                    todo[top++] = y;
                }
        }
        List<Integer> rest = new ArrayList<>();
        for (int c = 1; c <= n; c++)
            if (!seen[c]) rest.add(c);
        return rest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        List<Integer> rest = unreachedChambers(n, u, v, s);
        System.out.println(rest.size());
        if (!rest.isEmpty()) {
            StringBuilder out = new StringBuilder();
            for (int c : rest) out.append(out.length() == 0 ? "" : " ").append(c);
            System.out.println(out);
        }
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
