import java.io.*;
import java.util.*;

public class Main {
    // size is in recording order; at most L videos a night, d nights. Return the cap or -1.
    static long smallestCap(int n, int d, int L, int[] size) {
        if (n > (long) d * L) return -1;
        long low = 0, high = 0;
        for (int s : size) {
            low = Math.max(low, s);
            high += s;
        }
        while (low < high) {
            long cap = (low + high) / 2, used = 0;
            int nights = 1, files = 0;
            for (int s : size) {
                if (used + s > cap || files == L) {
                    nights++;
                    used = 0;
                    files = 0;
                }
                used += s;
                files++;
            }
            if (nights <= d) {
                high = cap;  // viz: fits
            } else {
                low = cap + 1;  // viz: short
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt(), L = in.nextInt();
        int[] size = new int[n];
        for (int i = 0; i < n; i++) size[i] = in.nextInt();
        System.out.println(smallestCap(n, d, L, size));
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
