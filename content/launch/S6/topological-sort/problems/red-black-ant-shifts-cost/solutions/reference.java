import java.io.*;
import java.util.*;

public class Main {
    // colours.charAt(i) is the colour of room i + 1; rule i is u[i] before v[i].
    static long cheapestShifts(String colours, int[] u, int[] v, long a, long b) {
        int n = colours.length();
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i < n; i++) after.add(new ArrayList<>());
        int[] need = new int[n], kind = new int[n];
        for (int i = 0; i < u.length; i++) {
            after.get(u[i] - 1).add(v[i] - 1);
            need[v[i] - 1]++;
        }
        for (int i = 0; i < n; i++) kind[i] = colours.charAt(i) == 'R' ? 0 : 1;
        long[] price = {a, b};
        long best = Long.MAX_VALUE;
        for (int first = 0; first < 2; first++) {
            int[] waiting = need.clone();
            int[][] ready = new int[2][n];
            int[] top = new int[2];
            for (int i = 0; i < n; i++)
                if (waiting[i] == 0) ready[kind[i]][top[kind[i]]++] = i;
            int colour = first, done = 0;
            long cost = 0;
            while (done < n) {
                if (top[colour] > 0) cost += price[colour];  // viz: shift
                while (top[colour] > 0) {
                    int room = ready[colour][--top[colour]];
                    done++;
                    for (int w : after.get(room))
                        if (--waiting[w] == 0) ready[kind[w]][top[kind[w]]++] = w;
                }
                colour = 1 - colour;
            }
            best = Math.min(best, cost);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long a = in.nextLong(), b = in.nextLong();
        String colours = in.next();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(cheapestShifts(colours, u, v, a, b));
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
