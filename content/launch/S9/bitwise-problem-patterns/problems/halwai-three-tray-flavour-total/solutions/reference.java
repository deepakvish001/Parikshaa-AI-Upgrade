import java.io.*;
import java.util.*;

public class Main {
    // a, b, c are the flavour numbers of the three trays. Return the total modulo 1000000007.
    static long flavourTotal(int n, int[] a, int[] b, int[] c) {
        long mod = 1000000007L;
        long total = 0;
        for (int bit = 0; bit < 30; bit++) {
            long noA = 0, noB = 0, hasC = 0;
            for (int i = 0; i < n; i++) {
                noA += 1 - ((a[i] >> bit) & 1);
                noB += 1 - ((b[i] >> bit) & 1);
                hasC += (c[i] >> bit) & 1;
            }
            long boxes = ((long) n * n - noA * noB) * hasC % mod;
            total = (total + boxes * (1L << bit)) % mod;  // viz: bit
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(flavourTotal(n, a, b, c));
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
