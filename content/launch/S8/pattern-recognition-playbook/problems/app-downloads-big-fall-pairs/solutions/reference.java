import java.io.*;
import java.util.*;

public class Main {
    static long bigFalls(int[] a, int d) {
        int size = 1000001;
        int[] tree = new int[size + 1];
        long total = 0;
        for (int seen = 0; seen < a.length; seen++) {
            int small = 0;
            for (int x = Math.min(a[seen] + d + 1, size); x > 0; x &= x - 1) small += tree[x];
            total += seen - small;  // viz: day
            for (int x = a[seen] + 1; x <= size; x += x & -x) tree[x]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bigFalls(a, d));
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
