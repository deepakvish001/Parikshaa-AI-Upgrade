import java.io.*;
import java.util.*;

// Mistake: the count is an int. With 10^5 days of 0 rain every block counts, 5000050000 in
// all, which is more than 2^31 - 1, so the int wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        long[] r = new long[n];
        for (int i = 0; i < n; i++) r[i] = in.nextLong();
        int left = 0;
        long total = 0;
        int count = 0;
        for (int right = 0; right < n; right++) {
            total += r[right];
            while (total > S) {
                total -= r[left];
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
