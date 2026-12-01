import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long m = in.nextLong(), r = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        long s = 0;      // the total of the days in the window (index i - k + 1 .. i), up to 2 * 10^14 in size
        int count = 0;   // windows whose total leaves remainder r
        for (int i = 0; i < n; i++) {
            s += p[i];               // day i joins
            if (i >= k) s -= p[i - k];   // day i - k leaves
            if (i >= k - 1) {        // the first full window ends at index k - 1
                long rem = ((s % m) + m) % m;   // Java % keeps the sign of s, so shift it into 0..m-1
                int hit = rem == r ? 1 : 0;
                count += hit;   // viz: window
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
