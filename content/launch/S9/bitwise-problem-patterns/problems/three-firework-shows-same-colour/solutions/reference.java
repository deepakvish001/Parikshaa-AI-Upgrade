import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the colour code of rocket i (0-indexed). Return the number of ways.
    static long countShows(int n, int k, int[] a) {
        int total = 0;
        for (int code : a) total ^= code;
        int now = 0, behind = 0;
        long ready = 0, ways = 0;
        for (int j = 0; j < n - 1; j++) {
            now ^= a[j];  // viz: walk
            if (j >= k) {
                behind ^= a[j - k];
                if (behind == total) ready++;  // viz: ready
            }
            if (now == 0) ways += ready;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countShows(n, k, a));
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
