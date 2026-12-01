import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the window total in int. With loads up to 10^9, 3 days already pass 2^31 - 1,
    // the total wraps around to a negative number and the window stops shrinking.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int best = -1, l = 0;
        int s = 0;
        for (int r = 0; r < n; r++) {
            s += a[r];
            while (s > S) {
                s -= a[l];
                l++;
            }
            if (s == S && l <= r && r - l + 1 > best) best = r - l + 1;
        }
        System.out.println(best);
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
