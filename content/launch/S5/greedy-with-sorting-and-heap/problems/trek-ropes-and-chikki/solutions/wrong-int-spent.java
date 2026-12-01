import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the right heap idea, but it adds up the energy spent in an int.
    // Once more than 2147483647 metres are paid, the int wraps to a negative number
    // and the trekker seems to have energy left for ever.
    static int farthestCamp(long[] h, int ropes, long energy) {
        PriorityQueue<Long> roped = new PriorityQueue<>();
        int n = h.length;
        int spent = 0;
        for (int i = 0; i + 1 < n; i++) {
            long d = h[i + 1] - h[i];
            if (d <= 0) continue;
            roped.add(d);
            if (roped.size() > ropes) {
                spent += roped.poll();
                if (spent > energy) return i;
            }
        }
        return n - 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long e = in.nextLong();
            long[] h = new long[n];
            for (int j = 0; j < n; j++) h[j] = in.nextLong();
            out.append(farthestCamp(h, k, e)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
