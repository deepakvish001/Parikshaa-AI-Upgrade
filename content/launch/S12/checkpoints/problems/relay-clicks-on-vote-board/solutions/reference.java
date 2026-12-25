import java.io.*;
import java.util.*;

public class Main {
    static final int[] STEP = {4, 5, 2, 3, 3, 1, 5, 4, 1, 2};

    static long upTo(long m) {
        long total = 0;
        for (long place = 1; place <= m; place *= 10) {
            long moves = m / place;
            total += moves / 10 * 30;  // viz: place
            for (int d = 0; d < moves % 10; d++) total += STEP[d];
            if (place > 1) total -= STEP[0] - 2;
        }
        return total;
    }

    // Return the number of bar changes while the board counts from a up to b.
    static long boardClicks(long a, long b) {
        return upTo(b) - upTo(a);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong();
        long b = in.nextLong();
        System.out.println(boardClicks(a, b));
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
