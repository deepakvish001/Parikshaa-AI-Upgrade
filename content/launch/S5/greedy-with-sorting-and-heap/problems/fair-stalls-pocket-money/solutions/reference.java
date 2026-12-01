import java.io.*;
import java.util.*;

public class Main {
    // Walk past the stalls in order and stop at every one. If the money drops below 0,
    // undo the worst stop taken so far: the most negative amount. Java's PriorityQueue is a
    // min-heap, so the most negative amount we took is on top.
    static int mostStops(long money, long[] gains) {
        PriorityQueue<Long> taken = new PriorityQueue<>();
        int stops = 0;
        for (long g : gains) {
            money += g;
            stops += 1;  // viz: take
            if (g < 0) taken.add(g);
            if (money < 0) {
                long worst = taken.poll();
                money -= worst;
                stops -= 1;  // viz: undo
            }
        }
        return stops;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long m = in.nextLong();
            long[] gains = new long[n];
            for (int i = 0; i < n; i++) gains[i] = in.nextLong();
            out.append(mostStops(m, gains)).append('\n');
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
