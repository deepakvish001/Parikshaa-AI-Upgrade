import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest height of the rotated sorted list.
    static int lowestFlag(int[] height) {
        int lo = 0, hi = height.length - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (height[mid] > height[hi]) lo = mid + 1;  // viz: right
            else if (height[mid] < height[hi]) hi = mid;  // viz: left
            else hi--;  // viz: twin
        }
        return height[lo];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        System.out.println(lowestFlag(height));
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
