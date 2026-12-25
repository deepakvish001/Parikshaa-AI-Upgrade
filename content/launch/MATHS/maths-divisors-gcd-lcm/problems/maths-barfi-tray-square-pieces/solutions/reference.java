import java.io.*;
import java.util.*;

public class Main {
    // Returns {number of squares, side of the last square}.
    static long[] cutTray(long a, long b) {
        long total = 0;
        while (b != 0) {
            total += a / b;  // viz: cut
            long rest = a % b;
            a = b;
            b = rest;
        }
        return new long[] {total, a};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong();
        long b = in.nextLong();
        long[] answer = cutTray(a, b);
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
