import java.io.*;
import java.util.*;

public class Main {
    // Return the number of reachable shelves modulo 1000000007.
    static long countShelves(int k, String shelf) {
        final long mod = 1000000007L;
        int zeros = 0, packs = 0, run = 0;
        zeros = 1;
        for (char ch : shelf.toCharArray()) {
            if (ch == '1') {
                run++;  // viz: book
            } else {
                packs += run / k;
                zeros++;  // viz: gap
                run = 0;
            }
        }
        zeros--;
        int top = packs + zeros;
        long[] fact = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[zeros] * fact[packs] % mod, inverse = 1;
        for (long e = mod - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) inverse = inverse * base % mod;
            base = base * base % mod;
        }
        return fact[top] * inverse % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int k = in.nextInt();
        String shelf = in.next();
        System.out.println(countShelves(k, shelf));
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
