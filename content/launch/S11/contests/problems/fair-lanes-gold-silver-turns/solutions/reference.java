import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] leader, int x) {
        while (leader[x] != x) {
            leader[x] = leader[leader[x]];
            x = leader[x];
        }
        return x;
    }
    // Return the lane numbers in walking order, or an empty array if there is no procession.
    static int[] processionRoute(int n, int[] u, int[] v, char[] colour) {
        int m = u.length;
        List<List<Integer>> gold = new ArrayList<>(), silver = new ArrayList<>();
        for (int s = 0; s <= n; s++) {
            gold.add(new ArrayList<>());
            silver.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            List<List<Integer>> side = colour[i] == 'G' ? gold : silver;
            side.get(u[i]).add(2 * i);
            side.get(v[i]).add(2 * i + 1);
        }
        int[] leader = new int[m], mate = new int[2 * m];
        for (int i = 0; i < m; i++) leader[i] = i;
        for (int s = 1; s <= n; s++) {
            if (gold.get(s).size() != silver.get(s).size()) return new int[0];
            for (int i = 0; i < gold.get(s).size(); i++) {
                int a = find(leader, gold.get(s).get(i) >> 1);
                leader[a] = find(leader, silver.get(s).get(i) >> 1);  // viz: tie
            }
        }
        int walks = 0;
        for (int i = 0; i < m; i++)
            if (find(leader, i) == i) walks++;
        for (int s = 1; s <= n; s++) {
            List<Integer> g = gold.get(s), t = silver.get(s);
            for (int i = 1; i < g.size(); i++) {
                int a = find(leader, g.get(0) >> 1), b = find(leader, g.get(i) >> 1);
                if (a != b) {
                    leader[a] = b;
                    Collections.swap(t, 0, i);
                    walks--;  // viz: swap
                }
            }
        }
        if (walks != 1) return new int[0];
        for (int s = 1; s <= n; s++)
            for (int i = 0; i < gold.get(s).size(); i++) {
                int g = gold.get(s).get(i), t = silver.get(s).get(i);
                mate[g] = t;
                mate[t] = g;
            }
        int[] order = new int[m];
        int end = 0;
        for (int k = 0; k < m; k++) {
            order[k] = (end >> 1) + 1;  // viz: step
            end = mate[end ^ 1];
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        char[] colour = new char[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            colour[i] = in.next().charAt(0);
        }
        int[] order = processionRoute(n, u, v, colour);
        StringBuilder out = new StringBuilder();
        if (order.length == 0) out.append(-1);
        for (int i = 0; i < order.length; i++) out.append(i > 0 ? " " : "").append(order[i]);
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
