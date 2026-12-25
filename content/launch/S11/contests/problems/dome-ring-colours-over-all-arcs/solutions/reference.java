import java.io.*;
import java.util.*;

public class Main {
    static long arcColours(int n, int[] c) {
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = (long) c[i] * 131072 + i;
        Arrays.sort(a);
        long total = 0;
        for (int from = 0; from < n;) {
            int to = from;
            while (to < n && a[to] / 131072 == a[from] / 131072) to++;
            total += (long) n * n;
            long previous = a[to - 1] % 131072 - n;
            for (int i = from; i < to; i++) {
                long gap = a[i] % 131072 - previous - 1;
                total -= gap * (gap + 1) / 2;  // viz: gap
                previous = a[i] % 131072;
            }
            from = to;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(arcColours(n, c));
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
