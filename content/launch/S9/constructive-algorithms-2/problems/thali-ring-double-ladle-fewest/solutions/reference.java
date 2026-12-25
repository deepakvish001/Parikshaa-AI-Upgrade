import java.io.*;
import java.util.*;

public class Main {
    // a, b are 0-based. Return the values x, or null.
    static long[] ladlePlan(int n, long[] a, long[] b) {
        long[] c = new long[n];
        long last = 0;
        for (int i = 0; i < n; i++) {
            last = b[i] - a[i] - last;
            c[i] = last;  // viz: chain
        }
        long t;
        if (n % 2 == 1) {
            if (c[n - 1] % 2 != 0) return null;
            t = c[n - 1] / 2;
        } else {
            if (c[n - 1] != 0) return null;
            long[] marks = new long[n];
            for (int i = 0; i < n; i++) marks[i] = i % 2 == 0 ? c[i] : -c[i];
            Arrays.sort(marks);
            t = marks[n / 2];
        }
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = i % 2 == 0 ? c[i] - t : c[i] + t;
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        long[] x = ladlePlan(n, a, b);
        if (x == null) {
            System.out.println("NO");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (long v : x) sb.append(v).append(' ');
        System.out.println("YES");
        System.out.println(sb.toString().trim());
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
