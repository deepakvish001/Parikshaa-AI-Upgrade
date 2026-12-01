import java.io.*;
import java.util.*;

public class Main {
    // Stretches with at most lim odd house numbers, counted by the delivery where they end.
    static long atMost(int[] a, int lim) {
        if (lim < 0) return 0;
        long total = 0;
        int odd = 0, left = 0;   // odd house numbers in the window a[left..right]
        for (int right = 0; right < a.length; right++) {
            if (a[right] % 2 != 0) odd++;   // -3 % 2 is -1 in Java, so test != 0, not == 1
            while (odd > lim) {
                if (a[left] % 2 != 0) odd--;
                left++;
            }
            total += right - left + 1;   // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long ans = atMost(a, k) - atMost(a, k - 1);
        System.out.println(ans);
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
