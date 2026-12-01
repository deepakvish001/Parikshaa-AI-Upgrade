import java.io.*;
import java.util.*;

public class Main {
    static long[] tmp;  // one shared buffer for every merge

    // Sort a[lo..hi] (merge sort) and return the number of pairs i < j inside it with a[i] - a[j] > k.
    // a[j] + k can reach 3 * 10^9 and the count passes 2^31, so use long.
    static long sortCount(long[] a, int lo, int hi, long k) {
        // TODO: your code here
        return 0;
    }

    // Return the number of pairs i < j of the whole array with a[i] - a[j] > k.
    static long countDropPairs(long[] a, long k) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
