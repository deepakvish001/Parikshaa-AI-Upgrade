import java.io.*;
import java.util.*;

// Mistake: keeps the window total and T * k in int. 3 readings of 10^9 already make 3 * 10^9,
// more than 2^31 - 1, so the total wraps to a negative number and the comparison goes wrong.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), t = in.nextInt();
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        int need = t * k;
        int total = 0;
        for (int i = 0; i < k; i++) total += r[i];
        int heavy = (total >= need) ? 1 : 0;
        for (int i = k; i < n; i++) {
            total += r[i] - r[i - k];
            if (total >= need) heavy++;
        }
        System.out.println(heavy);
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
