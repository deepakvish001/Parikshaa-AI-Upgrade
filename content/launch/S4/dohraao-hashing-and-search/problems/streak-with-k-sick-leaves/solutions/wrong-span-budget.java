import java.io.*;
import java.util.*;

public class Main {
    // Bug: shrinks the window while its span d[r] - d[l] is more than k, as if every day of the
    // span used a certificate. Only the missing days need one.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        Arrays.sort(t);
        int m = 0;
        long[] d = new long[n];
        for (int i = 0; i < n; i++)
            if (m == 0 || t[i] != d[m - 1]) d[m++] = t[i];
        long best = 0;
        int l = 0;
        for (int r = 0; r < m; r++) {
            while (d[r] - d[l] > k) l++;
            best = Math.max(best, r - l + 1);
        }
        System.out.println(best + k);
    }
}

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
