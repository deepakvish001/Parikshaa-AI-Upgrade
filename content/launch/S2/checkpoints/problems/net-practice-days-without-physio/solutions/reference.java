import java.io.*;
import java.util.*;

public class Main {
    static int soloDays(int n, int a, int b) {
        int x = a, y = b;
        while (y != 0) {
            int r = x % y;  // viz: step
            x = y;
            y = r;
        }
        int both = a / x * b;  // viz: lcm
        return n / a - n / both;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        System.out.println(soloDays(n, a, b));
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
