import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int mx = 1;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            mx = Math.max(mx, a[i]);
        }
        // spf[x] = smallest prime factor of x
        int[] spf = new int[mx + 1];
        for (int i = 2; i <= mx; i++) {
            if (spf[i] != 0) continue;
            for (long j = i; j <= mx; j += i)
                if (spf[(int) j] == 0) spf[(int) j] = i;
        }
        int[] cnt = new int[mx + 1];   // square-free part -> how many values so far have it
        long pairs = 0;
        for (int i = 0; i < n; i++) {
            int x = a[i];
            // square-free part: keep each prime that appears an odd number of times
            int core = 1, y = x;
            while (y > 1) {
                int p = spf[y], e = 0;
                while (y % p == 0) {
                    y /= p;
                    e++;
                }
                if (e % 2 == 1) core *= p;
            }
            long before = cnt[core];
            pairs += before;   // viz: value
            cnt[core]++;
        }
        System.out.println(pairs);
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
