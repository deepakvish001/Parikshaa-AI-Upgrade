import java.io.*;
import java.util.*;

public class Main {
    // The smallest number of books to pull off.
    static int booksToPull(int n, int[] t) {
        int[] keep = new int[n];
        int longest = 0;
        for (int i = 0; i < n; i++) {
            keep[i] = 1;
            for (int j = 0; j < i; j++)
                if (t[j] <= t[i] && keep[j] + 1 > keep[i])
                    keep[i] = keep[j] + 1;  // viz: grow
            longest = Math.max(longest, keep[i]);
        }
        return n - longest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(booksToPull(n, t));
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
