import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), m = in.nextLong(), k = in.nextLong();
        // TODO: the k-th smallest number of the n x m times table (repeats count)
        long ans = 0;
        System.out.println(ans);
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
