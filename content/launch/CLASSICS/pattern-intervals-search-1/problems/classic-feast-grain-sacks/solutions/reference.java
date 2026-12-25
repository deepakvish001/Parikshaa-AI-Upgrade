import java.io.*;
import java.util.*;

public class Main {
    // grain[i] is the sack of house i. Return the smallest possible heaviest sack.
    static int smallestLimit(int n, int k, int[] grain) {
        int low = grain[0], high = grain[0];
        for (int x : grain) {
            low = Math.min(low, x);
            high = Math.max(high, x);
        }
        while (low < high) {
            int mid = (low + high) / 2;
            int taken = 0;
            for (int i = 0; i < n; i++) {
                if (grain[i] <= mid) { taken++; i++; }
            }
            if (taken >= k) high = mid;  // viz: probe
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] grain = new int[n];
        for (int i = 0; i < n; i++) grain[i] = in.nextInt();
        System.out.println(smallestLimit(n, k, grain));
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
