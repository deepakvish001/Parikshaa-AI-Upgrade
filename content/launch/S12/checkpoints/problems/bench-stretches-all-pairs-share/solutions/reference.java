import java.io.*;
import java.util.*;

public class Main {
    // Return the number of friendly blocks.
    static long friendlyStretches(int[] c) {
        int top = 0;
        for (int x : c) top = Math.max(top, x + 1);
        int[] mu = new int[top], cnt = new int[top], size = new int[top];
        mu[1] = 1;
        for (int d = 1; d < top; d++) {
            for (int m = 2 * d; m < top; m += d) mu[m] -= mu[d];
            if (mu[d] != 0)
                for (int m = d; m < top; m += d) size[m]++;
        }
        int[][] divisors = new int[top][];
        for (int m = 1; m < top; m++) divisors[m] = new int[size[m]];
        int[] fill = new int[top];
        for (int d = 1; d < top; d++)
            if (mu[d] != 0)
                for (int m = d; m < top; m += d) divisors[m][fill[m]++] = d;
        int left = 0;
        long total = 0;
        for (int right = 0; right < c.length; right++) {
            while (true) {
                int coprime = 0;
                for (int d : divisors[c[right]]) coprime += mu[d] * cnt[d];
                if (coprime == 0) break;
                for (int d : divisors[c[left]]) cnt[d]--;
                left++;
            }
            for (int d : divisors[c[right]]) cnt[d]++;
            total += right - left + 1;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(friendlyStretches(c));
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
