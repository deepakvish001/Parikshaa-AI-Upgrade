import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // pre[i] = total of plots 1..i; pre[0] = 0. Totals reach 7 * 10^13, so long.
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            pre[i] = pre[i - 1] + a[i - 1];   // viz: build
        }
        int answer = -1;
        for (int i = 1; i <= n; i++) {
            // Plot i goes to the school: it is on neither side.
            long left = pre[i - 1];           // plots 1..i-1
            long right = pre[n] - pre[i];     // plots i+1..n
            if (left == right) {   // viz: check
                answer = i;
                break;                        // the first fair plot, so stop here
            }
        }
        System.out.println(answer);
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
