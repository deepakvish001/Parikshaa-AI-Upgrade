import java.io.*;
import java.util.*;

// Mistake: keeps the 2 totals in int. With 4 boxes of 10^9 rupees the front total wraps
// past 2^31 - 1 to a negative number, the comparison goes wrong, and it prints 1000000000
// instead of 2000000000.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int front = 0, back = 0;
        int fsum = 0, bsum = 0, best = 0;
        while (true) {
            if (fsum == bsum) best = fsum;
            if (front + back == n) break;
            if (fsum <= bsum) {
                fsum += a[front];
                front++;
            } else {
                back++;
                bsum += a[n - back];
            }
        }
        System.out.println(best);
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
