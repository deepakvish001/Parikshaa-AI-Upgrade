import java.io.*;
import java.util.*;

public class Main {
    // Return p[1..n] (as a 0-based array), or null if impossible.
    static int[] newLanes(int n, long s) {
        if (s % 2 != 0 || s > (long) n * n / 2) return null;
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i + 1;
        long left = s / 2;
        for (int i = 0; left > 0; i++) {
            int step = (int) Math.min(left, n - 1 - 2 * i);
            int t = p[i]; p[i] = p[i + step]; p[i + step] = t;  // viz: swap
            left -= step;
        }
        return p;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        int[] p = newLanes(n, s);
        StringBuilder out = new StringBuilder();
        if (p == null) out.append(-1);
        else for (int x : p) out.append(x).append(' ');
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
