import java.io.*;
import java.util.*;

// Mistake: the count is an int. With 10^5 cards of 1 and K >= 2 every block counts, which
// is 5000050000 blocks, more than 2^31 - 1, so the int wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long K = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int left = 0;
        long prod = 1;
        int count = 0;
        for (int right = 0; right < n; right++) {
            prod *= a[right];
            while (left <= right && prod >= K) {
                prod /= a[left];
                left++;
            }
            count += right - left + 1;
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
