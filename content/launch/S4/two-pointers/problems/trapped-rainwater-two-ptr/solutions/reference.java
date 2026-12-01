import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] h = new long[n];   // h[0..n-1]: column 1 is h[0]
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        int l = 0, r = n - 1;
        long leftMax = 0;    // tallest column in h[0..l]
        long rightMax = 0;   // tallest column in h[r..n-1]
        long water = 0;
        while (l < r) {
            if (h[l] < h[r]) {
                // a wall at least h[r] > h[l] stands on the right, so leftMax decides column l
                leftMax = Math.max(leftMax, h[l]);
                water += leftMax - h[l];   // viz: left
                l++;
            } else {
                // a wall at least h[l] >= h[r] stands on the left, so rightMax decides column r
                rightMax = Math.max(rightMax, h[r]);
                water += rightMax - h[r];   // viz: right
                r--;
            }
        }
        System.out.println(water);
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
