import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        Arrays.sort(t);              // the times, smallest first
        long count = 0;              // up to about 10^10: needs 64 bits
        for (int i = 0; i + 2 < n; i++) {
            long need = x - t[i];    // the other 2 questions must take less than this
            int l = i + 1, r = n - 1;
            while (l < r) {
                if (t[l] + t[r] < need) {
                    count += r - l;   // viz: take
                    l++;
                } else {
                    r--;   // viz: drop
                }
            }
        }
        System.out.println(count);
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
