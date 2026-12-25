import java.io.*;
import java.util.*;

public class Main {
    static int smallestBill(int[] h, int[] f, int k, int t) {
        int total = 0;
        for (int x : f) total += x;
        int[] fewest = new int[total + 1];
        Arrays.fill(fewest, 1000);
        fewest[0] = 0;
        for (int i = 0; i < h.length; i++) {
            for (int s = total; s >= 0; s--) {
                int best = 1000;
                if (s >= h[i]) best = fewest[s - h[i]];
                if (s >= f[i]) best = Math.min(best, fewest[s - f[i]] + 1);
                fewest[s] = best;
            }  // viz: add
        }
        for (int s = t; s <= total; s++)
            if (fewest[s] <= k) return s;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int t = in.nextInt();
        int[] h = new int[n];
        int[] f = new int[n];
        for (int i = 0; i < n; i++) {
            h[i] = in.nextInt();
            f[i] = in.nextInt();
        }
        System.out.println(smallestBill(h, f, k, t));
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
