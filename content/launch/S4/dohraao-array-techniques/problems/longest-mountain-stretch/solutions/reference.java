import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        // up[i]: how many strict climbs end at i (h[i - up[i]] < ... < h[i]).
        int[] up = new int[n];
        for (int i = 1; i < n; i++)
            if (h[i] > h[i - 1]) up[i] = up[i - 1] + 1;
        // down[i]: how many strict drops start at i (h[i] > ... > h[i + down[i]]).
        int[] down = new int[n];
        for (int i = n - 2; i >= 0; i--)
            if (h[i] > h[i + 1]) down[i] = down[i + 1] + 1;
        int best = 0;  // viz: ready
        for (int i = 0; i < n; i++) {
            if (up[i] > 0 && down[i] > 0) {  // i is a peak: a climb before it and a drop after it
                int length = up[i] + down[i] + 1;  // viz: peak
                if (length > best) {
                    best = length;  // viz: better
                }
            }
        }
        System.out.println(best);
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
