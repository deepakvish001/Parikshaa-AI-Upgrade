import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long p = in.nextLong();
            // Mistake: Arrays.binarySearch returns -(insertion point) - 1 when p is absent.
            // This turns it back with -i and forgets the - 1, so i is 1 too far right.
            int i = Arrays.binarySearch(a, p);
            if (i < 0) i = -i;
            long ans;
            if (i >= n) ans = a[n - 1];
            else if (i > 0 && p - a[i - 1] <= a[i] - p) ans = a[i - 1];
            else ans = a[i];
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}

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
