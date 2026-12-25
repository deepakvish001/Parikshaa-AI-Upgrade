import java.io.*;
import java.util.*;

public class Main {
    static int commonDivisor(int x, int y) {
        while (y != 0) {
            int r = x % y; x = y; y = r;  // viz: step
        }
        return x;
    }

    static int bothStickers(int n, int a, int b) {
        int lcm = a / commonDivisor(a, b) * b;
        return n / lcm;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(bothStickers(n, a, b));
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
