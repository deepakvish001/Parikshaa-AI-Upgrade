import java.io.*;
import java.util.*;

public class Main {
    static int[] search(int start, int[] head, int[] next, int[] to) {
        return null;
    }

    // door i joins a[i] and b[i]. Return the unavoidable rooms in walking order, or an empty array.
    static int[] mustPass(int n, int[] a, int[] b) {
        // TODO: your code here
        return new int[0];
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
