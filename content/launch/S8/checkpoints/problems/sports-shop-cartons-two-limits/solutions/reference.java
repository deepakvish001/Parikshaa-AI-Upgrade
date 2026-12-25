import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest carton strength that packs everything, or -1.
    static long smallestStrength(int k, int c, int[] weight) {
        if (weight.length > (long) k * c) return -1;
        long low = 0, high = 0;
        for (int x : weight) {
            low = Math.max(low, x);
            high += x;
        }
        while (low < high) {
            long mid = (low + high) / 2, load = 0;
            int used = 1, items = 0;
            for (int x : weight) {
                if (load + x > mid || items == c) { used++; load = 0; items = 0; }
                load += x;
                items++;
            }
            if (used <= k) high = mid;  // viz: test
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), c = in.nextInt();
        int[] weight = new int[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextInt();
        System.out.println(smallestStrength(k, c, weight));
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
