import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i] is the window of booth i+1. Return the count modulo 1000000007.
    static int countOrders(int[] a, int[] b) {
        int n = a.length;
        final int MOD = 1000000007;
        int[] row = new int[n];
        for (int length = 1; length <= n; length++) {
            for (int left = 0; left + length <= n; left++) {
                int right = left + length - 1;
                boolean l = a[left] <= length && length <= b[left];
                boolean r = a[right] <= length && length <= b[right];
                long ways = 0;
                if (length == 1) {
                    ways = l ? 1 : 0;
                } else {
                    if (l) ways = row[left + 1];
                    if (r) ways += row[left];
                }
                row[left] = (int) (ways % MOD);  // viz: cell
            }
        }
        return row[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(countOrders(a, b));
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
