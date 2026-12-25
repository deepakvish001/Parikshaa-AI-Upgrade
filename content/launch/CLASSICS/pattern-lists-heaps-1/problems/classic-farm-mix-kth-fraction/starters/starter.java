import java.io.*;
import java.util.*;

public class Main {
    // sizes: 1 and then primes, increasing. Return {oil, water} of the k-th smallest sizes[i] / sizes[j], i < j.
    static int[] kthFraction(int[] sizes, int k) {
        // TODO: your code here
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
