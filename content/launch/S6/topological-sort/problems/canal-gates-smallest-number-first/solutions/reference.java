import java.io.*;
import java.util.*;

public class Main {
    // rule i says: gate u[i] before gate v[i]. Return the order.
    static int[] openOrder(int n, int[] u, int[] v) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i <= n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n + 1];
        for (int i = 0; i < u.length; i++) {
            after.get(u[i]).add(v[i]);
            waiting[v[i]]++;
        }
        PriorityQueue<Integer> ready = new PriorityQueue<>();
        for (int g = 1; g <= n; g++)
            if (waiting[g] == 0) ready.add(g);
        int[] order = new int[n];
        int done = 0;
        while (!ready.isEmpty()) {
            int gate = ready.poll();
            order[done++] = gate;  // viz: open
            for (int w : after.get(gate))
                if (--waiting[w] == 0) ready.add(w);
        }
        return order;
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
        for (int g : openOrder(n, u, v)) out.append(g).append(' ');
        System.out.println(out.toString().trim());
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
