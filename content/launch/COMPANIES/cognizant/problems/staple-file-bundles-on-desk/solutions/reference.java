import java.io.*;
import java.util.*;

public class Main {
    // Fill pile with the bundle sizes from bottom to top and return how many there are.
    static int finalPile(long c, int[] p, long[] pile) {
        int size = 0;
        for (int pages : p) {
            long top = pages;
            while (size > 0 && pile[size - 1] <= top && pile[size - 1] + top <= c) {
                top += pile[--size];  // viz: staple
            }
            pile[size++] = top;  // viz: put
        }
        return size;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        long[] pile = new long[n];
        int size = finalPile(c, p, pile);
        StringBuilder out = new StringBuilder();
        out.append(size).append('\n');
        for (int i = 0; i < size; i++) {
            if (i > 0) out.append(' ');
            out.append(pile[i]);
        }
        System.out.println(out);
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
