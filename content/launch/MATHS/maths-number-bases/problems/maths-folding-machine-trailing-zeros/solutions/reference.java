import java.io.*;
import java.util.*;

public class Main {
    // Zeros at the end of a[0] * a[1] * ... written in base b.
    static long endingZeros(int[] a, int b) {
        int[] prime = new int[40];
        int[] power = new int[40];
        int m = 0;
        for (int d = 2; (long) d * d <= b; d++) {
            int e = 0;
            while (b % d == 0) {
                b /= d;
                e++;
            }
            if (e > 0) {
                prime[m] = d;
                power[m++] = e;
            }
        }
        if (b > 1) {
            prime[m] = b;
            power[m++] = 1;
        }
        long best = -1;
        for (int i = 0; i < m; i++) {
            long total = 0;
            for (int x : a) {
                int c = 0;
                while (x % prime[i] == 0) {
                    x /= prime[i];
                    c++;
                }
                total += c;  // viz: add
            }
            if (best < 0 || total / power[i] < best) best = total / power[i];
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int b = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(endingZeros(a, b));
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
