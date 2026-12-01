import java.io.*;
import java.util.*;

public class Main {
    // A stretch l..r is bookended when h[l] = h[r] = max(h[l..r]). Walk r from left to right with a stack
    // of (height, count): heights strictly falling from bottom to top, count = how many masts of that height
    // can still be a left end. The total reaches n(n + 1) / 2 = 5000050000: long.
    static long bookendStretches(int[] h) {
        int n = h.length;
        int[] stH = new int[n];
        long[] stC = new long[n];
        int top = 0;
        long total = 0;
        for (int x : h) {
            while (top > 0 && stH[top - 1] < x) top--;
            if (top > 0 && stH[top - 1] == x) {
                stC[top - 1]++;
            } else {
                stH[top] = x;
                stC[top] = 1;
                top++;
            }
            total += stC[top - 1];  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(bookendStretches(h));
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
