import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        // Arrays.sort on long[] sorts up (a fast primitive sort); we then read it from the top.
        Arrays.sort(p);  // viz: sorted
        long pay = 0, freed = 0;  // up to 2 * 10^14, so long
        for (int i = 0; i < n; i++) {
            long price = p[n - 1 - i];  // the i-th dearest item
            if (i % 3 == 2) {
                freed += price;  // viz: free
            } else {
                pay += price;  // viz: pay
            }
        }
        System.out.println(pay);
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
