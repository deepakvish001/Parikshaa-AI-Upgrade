import java.io.*;
import java.util.*;

public class Main {
    // Return the number of sets of boxes with total price k, modulo 1000000007.
    static int countBills(int n, int k, int[] p) {
        int[] ways = new int[k + 1];
        ways[0] = 1;
        int top = 0;
        for (int x : p) {
            for (int s = Math.min(k, top + x); s >= x; s--) {
                ways[s] = (ways[s] + ways[s - x]) % 1000000007;
            }
            top = Math.min(k, top + x);  // viz: box
        }
        return ways[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(countBills(n, k, p));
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
