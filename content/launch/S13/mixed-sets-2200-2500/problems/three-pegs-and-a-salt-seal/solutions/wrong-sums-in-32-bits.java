import java.io.*;
import java.util.*;

public class Main {
    static long ropeTriples(int n, int[] a) {
        final int V = 4096, W = 531441;
        long[] many = new long[V];
        for (int x : a) many[x]++;
        int[] three = new int[V];
        for (int x = 1; x < V; x++) three[x] = three[x >> 1] * 3 + (x & 1);
        // table[w]: digit 0 or 2 of w fixes a bit to 0 or 1, digit 1 leaves it free
        int[] table = new int[W];
        for (int x = 0; x < V; x++) table[2 * three[x]] = (int) many[x];
        for (int step = 1; step < W; step *= 3)
            for (int at = 0; at < W; at += 3 * step)
                for (int i = at; i < at + step; i++) table[i + step] = table[i] + table[i + 2 * step];
        int[] tags = new int[V];
        int size = 0;
        int total = 0;
        long ones = 0, twos = 0;
        for (int x = 0; x < V; x++) {
            if (many[x] == 0) continue;
            tags[size++] = x;
            total += twos * many[x];
            twos += ones * many[x];
            ones += many[x];
        }
        for (int i = 0; i < size; i++) {
            long fa = many[tags[i]], flat = 0;
            int code = three[tags[i]];
            for (int j = i + 1; j < size; j++) {
                long fc = many[tags[j]];
                flat += fc * (table[code + three[tags[j]]] - fa - fc);
            }
            total -= fa * flat;  // viz: tag
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(ropeTriples(n, a));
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
