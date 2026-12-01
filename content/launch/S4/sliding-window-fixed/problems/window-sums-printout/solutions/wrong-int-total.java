import java.io.*;
import java.util.*;

// Mistake: keeps the window total in an int. 3 readings of 10^9 make 3 * 10^9, more than
// 2^31 - 1, so the total wraps around and a negative number is printed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        int total = 0;
        for (int i = 0; i < k; i++) total += d[i];
        StringBuilder out = new StringBuilder().append(total);
        for (int i = k; i < n; i++) {
            total += d[i] - d[i - k];
            out.append(' ').append(total);
        }
        System.out.println(out);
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
