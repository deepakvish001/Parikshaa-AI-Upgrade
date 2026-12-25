import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of parcels that can have the same weight.
    static int mostEqual(int[] w, long k) {
        Arrays.sort(w);
        int left = 0, best = 0;
        long total = 0;
        for (int right = 0; right < w.length; right++) {
            total += w[right];
            while ((long) w[right] * (right - left + 1) - total > k) {
                total -= w[left];
                left++;
            }
            best = Math.max(best, right - left + 1);  // viz: grow
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(mostEqual(w, k));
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
