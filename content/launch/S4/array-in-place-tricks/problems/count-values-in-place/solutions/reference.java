import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // a[i] = the ward of trip i + 1, in 1..n. A cell can grow to n + n * n, about 10^10:
        // it needs long.
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Pass 1: ward v lives in cell v - 1. a[i] may already have some n added, so read its
        // ward with (a[i] - 1) % n.
        for (int i = 0; i < n; i++) {
            int j = (int) ((a[i] - 1) % n);
            a[j] += n;   // viz: mark
        }
        // Pass 2: cell v holds its original value (1..n) plus n per trip to ward v + 1.
        StringBuilder out = new StringBuilder();
        for (int v = 0; v < n; v++) {
            long cnt = (a[v] - 1) / n;
            if (v > 0) out.append(' ');
            out.append(cnt);   // viz: count
        }
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
