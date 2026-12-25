import java.io.*;
import java.util.*;

public class Main {
    // piece i takes t[i] hours (twice that for trainees) and fines w[i] per hour. Return the smallest total.
    static long leastFine(int n, int[] t, int[] w) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(t[x] * w[y], t[y] * w[x]));
        long big = Long.MAX_VALUE / 4;
        long[] best = {0};
        int total = 0;
        for (int i : order) {
            int d = t[i], c = w[i];
            long[] nxt = new long[total + d + 1];
            Arrays.fill(nxt, big);
            for (int a = 0; a <= total; a++) {
                long v = best[a];
                if (v == big) continue;
                nxt[a + d] = Math.min(nxt[a + d], v + (long) c * (a + d));
                nxt[a] = Math.min(nxt[a], v + 2L * c * (total - a + d));
            }
            best = nxt;
            total += d;  // viz: piece
        }
        long answer = big;
        for (long v : best) answer = Math.min(answer, v);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(leastFine(n, t, w));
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
