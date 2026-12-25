import java.io.*;
import java.util.*;

public class Main {
    // h[i] is the height of point i. Return the number of good cuts modulo 1000000007.
    static int countPlans(int n, int[] h) {
        int mod = 1000000007;
        int[] ways = new int[n + 1];
        int[] starts = new int[n];
        int[] sums = new int[n + 1];
        int[] higher = new int[n];
        int size = 0, tall = 0;
        ways[0] = 1;
        for (int i = 0; i < n; i++) {
            while (size > 0 && h[starts[size - 1]] > h[i]) size--;
            starts[size++] = i;
            sums[size] = (sums[size - 1] + ways[i]) % mod;
            while (tall > 0 && h[higher[tall - 1]] <= h[i]) tall--;
            int wall = tall == 0 ? -1 : higher[tall - 1];
            int low = 0, high = size;
            while (low < high) {
                int mid = (low + high) / 2;
                if (starts[mid] > wall) high = mid;
                else low = mid + 1;
            }
            ways[i + 1] = (sums[size] - sums[low] + mod) % mod;  // viz: stage
            higher[tall++] = i;
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(countPlans(n, h));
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
