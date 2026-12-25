import java.io.*;
import java.util.*;

public class Main {
    // Fill side (n letters L or R) and return the difference.
    static long splitStones(int n, long s, char[] side) {
        long total = n * s + (long) n * (n - 1) / 2;
        long k = n / 2;
        long low = k * s + k * (k - 1) / 2;
        long goal = Math.min(total / 2, low + k * (n - k));
        long full = (goal - low) / (n - k), rest = (goal - low) % (n - k);
        for (int i = 0; i < n; i++) side[i] = 'R';
        for (long i = 0; i < k; i++) {
            long move = 0;
            if (i >= k - full) move = n - k;
            else if (i == k - full - 1) move = rest;
            side[(int) (i + move)] = 'L';  // viz: place
        }
        return total - 2 * goal;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        char[] side = new char[n];
        long diff = splitStones(n, s, side);
        System.out.println(diff);
        System.out.println(new String(side));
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
