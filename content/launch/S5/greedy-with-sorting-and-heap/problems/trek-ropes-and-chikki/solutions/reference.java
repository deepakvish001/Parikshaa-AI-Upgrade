import java.io.*;
import java.util.*;

public class Main {
    // Walk from camp 0. A climb of d metres needs one rope or d units of energy.
    // Put every climb on a rope for now. When there are more climbs than ropes,
    // the SMALLEST roped climb is paid with energy instead: it is the cheapest one to pay.
    static int farthestCamp(long[] h, int ropes, long energy) {
        PriorityQueue<Long> roped = new PriorityQueue<>();  // min-heap of roped climbs
        int n = h.length;
        for (int i = 0; i + 1 < n; i++) {
            long d = h[i + 1] - h[i];
            if (d <= 0) continue;  // going down or level is free
            roped.add(d);  // viz: push
            if (roped.size() > ropes) {
                long small = roped.poll();
                energy -= small;  // viz: pay
                if (energy < 0) {
                    return i;  // viz: stuck
                }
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
