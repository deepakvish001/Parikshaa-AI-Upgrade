import java.io.*;
import java.util.*;

public class Main {
    static Random rng = new Random();

    // Three-way split of a[lo..hi] around the value v.
    // Afterwards a[lo..lt-1] < v, a[lt..gt] == v, a[gt+1..hi] > v. Returns {lt, gt}.
    static int[] partition3(int[] a, int lo, int hi, int v) {
        // TODO: your code here
        return new int[] {lo, hi};
    }

    // Sort a[lo..hi]: random pivot, three-way split, recurse into the smaller block.
    static void quickSort3(int[] a, int lo, int hi) {
        // TODO: your code here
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
