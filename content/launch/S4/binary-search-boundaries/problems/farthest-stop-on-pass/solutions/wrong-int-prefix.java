import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the running fares in int. With fares up to 10^9 the total passes 2^31 - 1 after 3 stops,
    // wraps around to a negative number, and the search compares wrong numbers.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = p[i - 1] + in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt();
            long b = in.nextLong();
            long lim = p[l] + b;
            int lo = l, hi = n, ans = l;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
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
