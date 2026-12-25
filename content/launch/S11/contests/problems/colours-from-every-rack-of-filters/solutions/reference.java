import java.io.*;
import java.util.*;

public class Main {
    static long totalColours(int[] a) {
        final long MOD = 1000000007L;
        int[] vec = new int[30];
        int[] where = new int[30];
        int[] order = new int[30];
        long total = 0;
        for (int r = 1; r <= a.length; r++) {
            int x = a[r - 1], at = r;
            while (x != 0) {
                int bit = 31 - Integer.numberOfLeadingZeros(x);
                if (vec[bit] == 0) {
                    vec[bit] = x;
                    where[bit] = at;
                    break;
                }
                if (where[bit] < at) {
                    int v = vec[bit]; vec[bit] = x; x = v;
                    int w = where[bit]; where[bit] = at; at = w;
                }
                x ^= vec[bit];
            }
            int size = 0;
            for (int b = 0; b < 30; b++)
                if (where[b] != 0) order[size++] = where[b];
            java.util.Arrays.sort(order, 0, size);
            long part = 0, previous = r, ways = 1;
            for (int k = size - 1; k >= 0; k--) {
                part += (previous - order[k]) * ways;
                previous = order[k];
                ways *= 2;
            }
            part += previous * ways;
            total = (total + part % MOD) % MOD;  // viz: end
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(totalColours(a));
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
