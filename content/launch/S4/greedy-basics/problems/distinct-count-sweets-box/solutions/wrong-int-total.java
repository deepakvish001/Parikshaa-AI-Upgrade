import java.io.*;
import java.util.*;

// Keeps the total in int. With 8 * 10^4 kinds of 10^9 sweets each the answer is about 3.2 * 10^9,
// past 2^31 - 1, and it wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        Arrays.sort(c);
        int allowed = c[n - 1], removed = 0;
        for (int i = n - 1; i >= 0; i--) {
            int keep = Math.min(c[i], allowed);
            removed += c[i] - keep;
            allowed = Math.max(0, keep - 1);
        }
        System.out.println(removed);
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
