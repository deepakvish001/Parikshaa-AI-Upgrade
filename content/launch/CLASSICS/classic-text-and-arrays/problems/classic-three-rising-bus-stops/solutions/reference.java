import java.io.*;
import java.util.*;

public class Main {
    // Return 1 if some i < j < k has count[i] < count[j] < count[k], else 0.
    static int risingTriple(int[] count) {
        int low = 1000000000, mid = 1000000000;
        for (int x : count) {
            if (x > mid) return 1;
            if (x <= low)
                low = x;  // viz: low
            else
                mid = x;  // viz: mid
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(risingTriple(a) == 1 ? "YES" : "NO");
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
