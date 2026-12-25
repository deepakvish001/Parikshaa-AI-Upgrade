import java.io.*;
import java.util.*;

public class Main {
    // Return a string of 'L' and 'R' for the weights 1, 3, ..., 2n-1, or "-1".
    static String splitWeights(int n, long d) {
        long total = (long) n * n;
        if (Math.abs(d) > total || (total + d) % 2 != 0) return "-1";
        long left = (total + d) / 2;
        if (left == 2 || left == total - 2) return "-1";
        char[] pans = new char[n];
        for (int i = n - 1; i >= 0; i--) {
            long w = 2L * i + 1;
            pans[i] = 'R';
            if (w <= left && left - w != 2) {  // viz: weigh
                pans[i] = 'L';
                left -= w;
            }
        }
        return new String(pans);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long d = in.nextLong();
            out.append(splitWeights(n, d)).append('\n');
        }
        System.out.print(out);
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
