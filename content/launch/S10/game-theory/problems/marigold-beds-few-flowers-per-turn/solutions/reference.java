import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the number of flowers in bed i. Return {count, smallest}.
    static long[] winningPlucks(int k, int[] a) {
        long m = k + 1L, total = 0;
        for (int x : a) total ^= x % m;
        long cnt = 0, least = 0;
        for (int x : a) {
            long g = x % m, t = g ^ total;
            if (total == 0 || t > k) continue;  // viz: bed
            long r = t < g ? g - t : g + m - t;
            if (r > x) continue;
            cnt++;
            if (least == 0 || r < least) least = r;
        }
        return new long[] {cnt, least};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = winningPlucks(k, a);
        System.out.println(answer[0] + " " + answer[1]);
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
