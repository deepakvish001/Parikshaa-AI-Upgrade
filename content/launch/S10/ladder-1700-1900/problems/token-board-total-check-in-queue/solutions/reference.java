import java.io.*;
import java.util.*;

public class Main {
    static int[] buildQueue(int n, long s) {
        long low = (long) n * (n + 1) / 2;
        if (s < low || s > (long) n * n) return new int[0];
        long extra = s - low;
        int[] order = new int[n];
        for (int i = 0; i < n; i++) order[i] = i + 1;
        if (extra == 0) return order;
        long width = 2;
        while (width * (width - 1) / 2 < extra) width++;  // viz: grow
        int start = (int) (n - width + 1);
        int first = (int) (start + extra - (width - 1) * (width - 2) / 2);
        int at = start - 1;
        order[at++] = first;
        if (first != n) order[at++] = n;
        for (int t = start; t < n; t++)
            if (t != first) order[at++] = t;
        return order;  // viz: tail
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        int[] order = buildQueue(n, s);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < order.length; i++) out.append(i > 0 ? " " : "").append(order[i]);
        System.out.println(order.length == 0 ? "-1" : out.toString());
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
