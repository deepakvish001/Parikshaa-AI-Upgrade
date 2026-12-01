import java.io.*;
import java.util.*;

// Mistake: keeps the prefix sums in an int. With results near 10^9, pre[2] is already
// 2 * 10^9, more than 2^31 - 1, so it wraps to a negative number and good stretches are missed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] pre = new int[n + 1];
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + in.nextInt();
        long count = 0;
        for (int lo = 1; lo <= n; lo++) {
            for (int hi = lo; hi <= n; hi++) {
                if (pre[hi] - pre[lo - 1] > 0) count++;
            }
        }
        System.out.println(count);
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
