import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            if (k > n) {
                // MEX = k needs all of 0, 1, ..., k - 1 on the board: k different numbers, but only n players.
                out.append("-1\n");  // viz: impossible
                continue;
            }
            long[] arr = new long[n];
            for (int v = 0; v < k; v++) arr[v] = v;  // viz: must
            // The other n - k players wear k + 1: it is not k, so k stays missing, and it fills no gap below k.
            for (int i = (int) k; i < n; i++) arr[i] = k + 1;  // viz: fill
            for (int i = 0; i < n; i++) out.append(arr[i]).append(i + 1 < n ? ' ' : '\n');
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
