import java.io.*;
import java.util.*;

public class Main {
    // Return the total number of balls in all spells. Spell i is overs[i] overs and balls[i] balls.
    static long totalBalls(long[] overs, long[] balls) {
        // TODO: your code here
        return 0;
    }

    // Return total balls in cricket notation, for example 62 balls -> "10.2".
    static String asOvers(long total) {
        // TODO: your code here
        return "0.0";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long[] overs = new long[k], balls = new long[k];
        for (int i = 0; i < k; i++) {
            overs[i] = in.nextLong();
            balls[i] = in.nextLong();
        }
        System.out.println(asOvers(totalBalls(overs, balls)));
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
