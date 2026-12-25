import java.io.*;
import java.util.*;

public class Main {
    // need[i] is k of chest i + 1; key i goes from u[i] to v[i]. Return the chests in order.
    static List<Integer> openChests(int[] need, int[] u, int[] v) {
        int n = need.length;
        List<List<Integer>> inside = new ArrayList<>();
        for (int i = 0; i <= n; i++) inside.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) inside.get(u[i]).add(v[i]);
        int[] left = new int[n + 1];
        PriorityQueue<Integer> ready = new PriorityQueue<>();
        for (int c = 1; c <= n; c++) {
            left[c] = need[c - 1];
            if (left[c] == 0) ready.add(c);
        }
        List<Integer> order = new ArrayList<>();
        while (!ready.isEmpty()) {
            int chest = ready.poll();
            order.add(chest);  // viz: open
            for (int w : inside.get(chest))
                if (--left[w] == 0) ready.add(w);
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] need = new int[n];
        for (int i = 0; i < n; i++) need[i] = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        List<Integer> order = openChests(need, u, v);
        System.out.println(order.size());
        if (!order.isEmpty()) {
            StringBuilder out = new StringBuilder();
            for (int c : order) out.append(c).append(' ');
            System.out.println(out.toString().trim());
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
