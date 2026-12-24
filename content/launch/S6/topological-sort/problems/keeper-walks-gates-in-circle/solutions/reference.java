import java.io.*;
import java.util.*;

public class Main {
    // Fill order and return the number of rounds, or return -1.
    static int keeperRounds(int n, int[] u, int[] v, int[] order) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i <= n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n + 1];
        for (int i = 0; i < u.length; i++) {
            after.get(u[i]).add(v[i]);
            waiting[v[i]]++;
        }
        PriorityQueue<Integer> ahead = new PriorityQueue<>(), behind = new PriorityQueue<>();
        for (int g = 1; g <= n; g++)
            if (waiting[g] == 0) ahead.add(g);
        int rounds = 1, done = 0;
        while (!ahead.isEmpty() || !behind.isEmpty()) {
            if (ahead.isEmpty()) {
                PriorityQueue<Integer> t = ahead;
                ahead = behind;
                behind = t;
                rounds++;
            }
            int g = ahead.poll();
            order[done++] = g;  // viz: open
            for (int w : after.get(g))
                if (--waiting[w] == 0) {
                    if (w > g) ahead.add(w);
                    else behind.add(w);
                }
        }
        return done < n ? -1 : rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] order = new int[n];
        int rounds = keeperRounds(n, u, v, order);
        System.out.println(rounds);
        if (rounds != -1) {
            StringBuilder out = new StringBuilder();
            for (int g : order) out.append(g).append(' ');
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
