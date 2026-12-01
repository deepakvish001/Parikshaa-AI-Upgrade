import java.io.*;
import java.util.*;

public class Main {
    // Bug: the total is an int, so for big counters it passes 2147483647 and wraps around.
    static int flipsFromZero(long n) {
        int total = 0;
        long step = 1;
        while (step <= n) {
            total += n / step;
            step *= 2;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            out.append(flipsFromZero(b) - flipsFromZero(a)).append('\n');
        }
        System.out.print(out);
    }
}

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
