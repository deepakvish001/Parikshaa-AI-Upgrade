import java.io.*;
import java.util.*;

// Mistake: keeps the counts in int. A day can have more than 2^31 - 1 happy customers
// (3 minutes of 10^9 already make 3 * 10^9), and the int wraps around to a wrong number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] c = new int[n];
        int[] t = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        int base = 0;
        for (int i = 0; i < n; i++)
            if (t[i] == 0) base += c[i];
        int win = 0;
        for (int i = 0; i < k; i++) win += c[i] * t[i];
        int best = win;
        for (int i = k; i < n; i++) {
            win += c[i] * t[i] - c[i - k] * t[i - k];
            if (win > best) best = win;
        }
        System.out.println(base + best);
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
