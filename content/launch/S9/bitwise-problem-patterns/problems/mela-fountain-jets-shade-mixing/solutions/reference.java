import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the starting shade of jet i + 1. Return the shades after t seconds.
    static int[] finalShades(int n, int s, long t, int[] a) {
        int[] shades = a.clone();
        for (long reach = s; t > 0 && reach < n; t >>= 1, reach *= 2) {
            if ((t & 1) == 1) {
                for (int i = n - 1; i >= reach; i--) {
                    shades[i] ^= shades[i - (int) reach];  // viz: mix
                }
            }
        }
        return shades;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int s = in.nextInt();
        long t = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] shades = finalShades(n, s, t, a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(i > 0 ? " " : "").append(shades[i]);
        System.out.println(out);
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
