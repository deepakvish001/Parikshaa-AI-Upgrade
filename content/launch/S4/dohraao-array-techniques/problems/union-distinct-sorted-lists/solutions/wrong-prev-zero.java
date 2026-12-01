import java.io.*;
import java.util.*;

// Mistake: starts "last" at 0 and counts a value when it differs from last, without a
// "nothing counted yet" check. If the smallest score is 0, it looks like a repeat and is lost.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[m];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        for (int k = 0; k < m; k++) b[k] = in.nextLong();
        int i = 0, j = 0;
        long count = 0, last = 0;
        while (i < n || j < m) {
            long x;
            if (j == m || (i < n && a[i] <= b[j])) x = a[i++];
            else x = b[j++];
            if (x != last) {
                count++;
                last = x;
            }
        }
        System.out.println(count);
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
