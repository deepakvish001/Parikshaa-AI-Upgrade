import java.io.*;
import java.util.*;

public class Main {
    // Seats are numbered from 1 in the story; boxes are numbered from 0. The method gets a copy of
    // the reference, so a[x] = ... changes the caller's array.
    static void swapSeats(int[] a, int i, int j) {
        int x = i - 1;
        int y = j - 1;
        int tmp = a[x];  // viz: hold
        a[x] = a[y];
        a[y] = tmp;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        for (int k = 0; k < n; k++) a[k] = in.nextInt();
        for (int r = 0; r < q; r++) {
            int i = in.nextInt();
            int j = in.nextInt();
            swapSeats(a, i, j);
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(a[k]);
        }
        System.out.println(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
