import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] t = new long[n];   // the taken locker numbers, as written
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        // TODO: prepare what you need from t here
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long k = in.nextLong();
            long ans = 0;   // TODO: the k-th smallest free locker number
            out.append(ans).append('\n');
        }
        System.out.print(out);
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
