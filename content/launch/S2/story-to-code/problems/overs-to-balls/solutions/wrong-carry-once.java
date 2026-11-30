import java.io.*;
import java.util.*;

public class Main {
    // Wrong: carries the balls into overs only once at the end with an if, so when the
    // spells have 12 or more spare balls the ball part can still be 6 or more.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long sumOvers = 0, sumBalls = 0;
        for (int i = 0; i < k; i++) {
            sumOvers += in.nextLong();
            sumBalls += in.nextLong();
        }
        if (sumBalls >= 6) {
            sumOvers += 1;
            sumBalls -= 6;
        }
        System.out.println(sumOvers + "." + sumBalls);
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
