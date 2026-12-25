import java.io.*;
import java.util.*;

public class Main {
    static long kthCharge(int n, long k, int[] w) {
        int[] before = new int[n], after = new int[n], st = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            after[i] = n;
            while (size > 0 && w[st[size - 1]] >= w[i]) after[st[--size]] = i;
            before[i] = size > 0 ? st[size - 1] : -1;
            st[size++] = i;
        }
        long low = 1, high = 1;
        for (int i = 0; i < n; i++) high = Math.max(high, (long) w[i] * (after[i] - before[i] - 1));
        while (low < high) {
            long mid = low + (high - low) / 2;
            long found = 0;
            for (int i = 0; i < n; i++) {
                long a = i - before[i], b = after[i] - i;
                long most = Math.min(mid / w[i], a + b - 1);
                found += most * (most + 1) / 2;
                if (most > a) found -= (most - a) * (most - a + 1) / 2;
                if (most > b) found -= (most - b) * (most - b + 1) / 2;
            }
            if (found >= k) high = mid;  // viz: test
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(kthCharge(n, k, w));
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
