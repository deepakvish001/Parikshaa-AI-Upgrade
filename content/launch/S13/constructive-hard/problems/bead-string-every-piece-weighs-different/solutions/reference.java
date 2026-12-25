import java.io.*;
import java.util.*;

public class Main {
    static boolean isPrime(int p) {
        for (int d = 2; d * d <= p; d++)
            if (p % d == 0) return false;
        return true;
    }

    // Return the n weights in order.
    static int[] stringBeads(int n, int b) {
        int p = Math.max(3, n + 1);
        while (!isPrime(p)) p++;
        int[] beads = new int[n];
        int before = 0;
        for (int k = 1; k <= n; k++) {
            int square = k * k % p;
            beads[k - 1] = b + p - 1 + square - before;  // viz: bead
            before = square;
        }
        return beads;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), b = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int w : stringBeads(n, b)) out.append(w).append(' ');
        System.out.println(out.toString().trim());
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
