import java.io.*;
import java.util.*;

public class Main {
    static int[] order;
    static int size, bad;

    // every pattern over the levers in free, from a to b (different parity)
    static void full(int a, int b, int free) {
        int d = Integer.lowestOneBit(a ^ b), rest = free ^ d;
        if (rest == 0) {
            order[size++] = a;
            order[size++] = b;  // viz: pair
            return;
        }
        int c = a ^ Integer.lowestOneBit(rest);
        full(a, c, rest);
        full(c ^ d, b, rest);
    }

    // the same without the bad pattern; a and b have the other parity
    static void skip(int a, int b, int free) {
        int d = Integer.lowestOneBit(a ^ b), rest = free ^ d;
        int one = Integer.lowestOneBit(rest), two = Integer.lowestOneBit(rest ^ one);
        if (two == 0) {
            order[size++] = a;
            order[size++] = a ^ b ^ bad;
            order[size++] = b;  // viz: three
            return;
        }
        if (((a ^ bad) & d) == 0) {
            int c = a ^ one ^ two;
            skip(a, c, rest);
            full(c ^ d, b, rest);
        } else {
            int c = a ^ one;
            if (c == (b ^ d)) c = a ^ two;
            full(a, c, rest);
            skip(c ^ d, b, rest);
        }
    }

    // Return the patterns in order, or an empty array if there is no such test.
    static int[] leverWalk(int n, int a, int b, int f) {
        int odd = Integer.bitCount(f) % 2;
        if (Integer.bitCount(a) % 2 == odd || Integer.bitCount(b) % 2 == odd) return new int[0];
        order = new int[(1 << n) - 1];
        size = 0;
        bad = f;
        skip(a, b, (1 << n) - 1);
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt(), f = in.nextInt();
        int[] walk = leverWalk(n, a, b, f);
        StringBuilder sb = new StringBuilder();
        for (int x : walk) sb.append(x).append(' ');
        System.out.println(walk.length == 0 ? "-1" : sb.toString().trim());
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
