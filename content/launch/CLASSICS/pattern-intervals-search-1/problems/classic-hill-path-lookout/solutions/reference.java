import java.io.*;
import java.util.*;

public class Main {
    // height[i] is the height of stone i + 1. Return the number (from 1) of any lookout stone.
    static int peakStone(int n, int[] height) {
        int low = 0, high = n - 1;
        while (low < high) {
            int mid = (low + high) / 2;  // viz: probe
            if (height[mid] < height[mid + 1]) low = mid + 1;
            else high = mid;
        }
        return low + 1;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        System.out.println(peakStone(n, height));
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
