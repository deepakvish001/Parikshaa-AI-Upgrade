import java.io.*;
import java.util.*;

public class Main {
    // baskets is sorted from small to large. Return the honour number h.
    static int hIndex(int n, int[] baskets) {
        int low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;  // viz: probe
            if (baskets[mid] >= n - mid) high = mid;
            else low = mid + 1;
        }
        return n - low;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] baskets = new int[n];
        for (int i = 0; i < n; i++) baskets[i] = in.nextInt();
        System.out.println(hIndex(n, baskets));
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
