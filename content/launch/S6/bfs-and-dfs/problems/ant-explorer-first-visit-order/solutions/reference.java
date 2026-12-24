import java.io.*;
import java.util.*;

public class Main {
    // Return the chambers in the order the ant first enters them.
    static List<Integer> visitOrder(int n, int[] u, int[] v) {
        List<List<Integer>> tunnel = new ArrayList<>();
        for (int i = 0; i <= n; i++) tunnel.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            tunnel.get(u[i]).add(v[i]);
            tunnel.get(v[i]).add(u[i]);
        }
        for (List<Integer> row : tunnel) Collections.sort(row);
        boolean[] seen = new boolean[n + 1];
        int[] read = new int[n + 1];
        int[] path = new int[n + 1];
        int top = 0;
        List<Integer> diary = new ArrayList<>();
        seen[1] = true;
        path[top++] = 1;
        diary.add(1);
        while (top > 0) {
            int x = path[top - 1];
            if (read[x] == tunnel.get(x).size()) {
                top--;
                continue;
            }
            int y = tunnel.get(x).get(read[x]++);
            if (!seen[y]) {
                seen[y] = true;
                diary.add(y);  // viz: enter
                path[top++] = y;
            }
        }
        return diary;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int c : visitOrder(n, u, v)) out.append(out.length() == 0 ? "" : " ").append(c);
        System.out.println(out);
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
