import java.io.*;
import java.util.*;

public class Main {
    // Return the minute by which every hungry enclosure has food, or -1.
    static long lastFed(long n, long k, int[] hungry) {
        long a = k % n, b = n, u = 1, v = 0;
        while (b != 0) {
            long q = a / b;
            long r = a - q * b;
            a = b;
            b = r;
            long w = u - q * v;
            u = v;
            v = w;
        }
        long g = a;  // viz: gcd
        long size = n / g;
        long inverse = (u % size + size) % size;
        long best = 0;
        for (int x : hungry) {
            if (x % g != 0) return -1;
            best = Math.max(best, x / g * inverse % size);  // viz: place
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), k = in.nextLong();
        int m = in.nextInt();
        int[] hungry = new int[m];
        for (int i = 0; i < m; i++) hungry[i] = in.nextInt();
        System.out.println(lastFed(n, k, hungry));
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
