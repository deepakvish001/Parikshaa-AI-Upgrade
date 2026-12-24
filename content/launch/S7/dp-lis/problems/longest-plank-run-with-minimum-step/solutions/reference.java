import java.io.*;
import java.util.*;

public class Main {
    // The largest number of planks in a rail.
    static int longestRun(int n, int d, int[] len) {
        int[] ends = new int[n];
        int size = 0;
        for (int x : len) {
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] <= x - d) lo = mid + 1;
                else hi = mid;
            }
            if (lo == size) ends[size++] = x;      // viz: longer
            else if (x < ends[lo]) ends[lo] = x;   // viz: lower
        }
        return size;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] len = new int[n];
        for (int i = 0; i < n; i++) len[i] = in.nextInt();
        System.out.println(longestRun(n, d, len));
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
