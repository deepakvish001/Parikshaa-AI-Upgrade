import java.io.*;
import java.util.*;

public class Main {
    // Return the shades of places 1..n, or an empty array if no ring is valid.
    static int[] shadeRing(int n, int a, int b) {
        int[] ring = new int[n];
        if (n == 1 || a == 1 || b == 1) {
            for (int i = 0; i < n; i++) ring[i] = i + 1;
            return ring;
        }
        if ((long) a * b >= n) return new int[0];
        int at = 0;
        for (int rem = b - 1; rem >= 0; rem--) {
            for (int shade = rem + 1; shade <= n; shade += b) {
                ring[at++] = shade;  // viz: lay
            }
        }
        return ring;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
            int[] ring = shadeRing(n, a, b);
            if (ring.length == 0) out.append(-1);
            for (int i = 0; i < ring.length; i++) out.append(i > 0 ? " " : "").append(ring[i]);
            out.append('\n');
        }
        System.out.print(out);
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
