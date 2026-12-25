import java.io.*;
import java.util.*;

public class Main {
    static int winningCuts(int n, int k, int[] a) {
        int shortReels = 0;
        for (int x : a)
            if (x <= k) shortReels++;
        if (shortReels > 0) return shortReels;
        long size = (long) k + 1, total = 0;
        for (int x : a) total ^= x % size;
        int good = 0;
        if (total != 0) {
            for (int i = 0; i < n; i++) {
                long value = a[i] % size;
                long target = value ^ total;
                if (target < value || (target <= k && a[i] - size > k)) {
                    good++;  // viz: reel
                }
            }
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(winningCuts(n, k, a));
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
