import java.io.*;
import java.util.*;

public class Main {
    // pairs[i] is {a, b}. Returns {pair number (from 1), rounds}.
    static int[] slowestPair(long[][] pairs) {
        int best = 0, most = -1;
        for (int i = 0; i < pairs.length; i++) {
            long x = Math.max(pairs[i][0], pairs[i][1]);
            long y = Math.min(pairs[i][0], pairs[i][1]);
            int rounds = 0;
            while (y != 0) {
                long rest = x % y;  // viz: round
                x = y;
                y = rest;
                rounds++;
            }
            if (rounds > most) {
                most = rounds;
                best = i + 1;
            }
        }
        return new int[] {best, most};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[][] pairs = new long[t][2];
        for (int i = 0; i < t; i++) {
            pairs[i][0] = in.nextLong();
            pairs[i][1] = in.nextLong();
        }
        int[] answer = slowestPair(pairs);
        System.out.println(answer[0] + " " + answer[1]);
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
