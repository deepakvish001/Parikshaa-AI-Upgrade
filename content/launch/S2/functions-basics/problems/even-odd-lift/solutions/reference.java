import java.io.*;
import java.util.*;

public class Main {
    // Even means the remainder by 2 is 0. Compare with 0, never with 1:
    // in Java -3 % 2 is -1, but -4 % 2 is still 0.
    static boolean isEven(long n) {
        return n % 2 == 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long floor = in.nextLong();
            boolean even = isEven(floor);  // viz: check
            String lift = even ? "EVEN" : "ODD";
            out.append(lift).append('\n');  // viz: print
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
