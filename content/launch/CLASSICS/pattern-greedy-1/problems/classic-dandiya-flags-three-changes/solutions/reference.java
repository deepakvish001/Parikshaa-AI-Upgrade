import java.io.*;
import java.util.*;

public class Main {
    static long narrowestGap(int[] a) {
        int[] b = a.clone();
        Arrays.sort(b);
        int n = b.length;
        if (n <= 4) return 0;
        long best = (long) b[n - 1] - b[0];
        for (int low = 0; low < 4; low++) {
            long gap = (long) b[n - 4 + low] - b[low];  // viz: try
            if (gap < best) best = gap;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(narrowestGap(a));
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
