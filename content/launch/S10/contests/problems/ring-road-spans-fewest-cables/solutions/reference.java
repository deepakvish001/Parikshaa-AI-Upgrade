import java.io.*;
import java.util.*;

public class Main {
    static long fewestCables(int n, long[] a) {
        long rises = 0, top = 0;
        for (int i = 0; i < n; i++) {
            long step = a[i] - a[(i + n - 1) % n];
            rises += Math.max(step, 0);  // viz: span
            top = Math.max(top, a[i]);
        }
        return Math.max(rises, top);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(fewestCables(n, a));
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
