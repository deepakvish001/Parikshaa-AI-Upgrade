import java.io.*;
import java.util.*;

public class Main {

    // a[0..n-1] are the codes; comparison i is l1[i], r1[i], l2[i], r2[i]. Return {code, first, second} for each.
    static int[][] firstDifference(int n, int[] a, int q, int[] l1, int[] r1, int[] l2, int[] r2) {
        // TODO: your code here
        return new int[0][];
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
