import java.io.*;
import java.util.*;

public class Main {
    // Return the index of the largest value in a[i ..], the first one on a tie. Use recursion (no loop).
    // Base case: i == n - 1, only a[i] is left. Recursive case: compare a[i] with the best of a[i + 1 ..].
    static int bestIndexFrom(long[] a, int i) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        int idx = bestIndexFrom(a, 0);
        System.out.println(a[idx] + " " + idx);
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
