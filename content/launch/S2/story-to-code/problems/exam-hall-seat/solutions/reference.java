import java.io.*;
import java.util.*;

public class Main {
    // roll - 1 students sit before this one; every full hall holds s of them.
    static long hallOf(long roll, long s) {
        long hall = (roll - 1) / s + 1;  // viz: hall
        return hall;
    }

    // Inside the hall, (roll - 1) % s students sit before this one.
    static long seatOf(long roll, long s) {
        long seat = (roll - 1) % s + 1;  // viz: seat
        return seat;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long h = in.nextLong(), s = in.nextLong();
        int q = in.nextInt();
        long[] rolls = new long[q];
        for (int i = 0; i < q; i++) rolls[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            out.append(hallOf(rolls[i], s)).append(' ').append(seatOf(rolls[i], s)).append('\n');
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
