import java.io.*;
import java.util.*;

public class Main {
    // Return the hall (1-based) of this roll number. Every hall has s seats.
    static long hallOf(long roll, long s) {
        // TODO: your code here
        return 0;
    }

    // Return the seat (1-based) of this roll number inside its hall.
    static long seatOf(long roll, long s) {
        // TODO: your code here
        return 0;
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
