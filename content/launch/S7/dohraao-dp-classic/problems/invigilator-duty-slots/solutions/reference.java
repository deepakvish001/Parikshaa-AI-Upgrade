import java.io.*;
import java.util.*;

public class Main {
    static long bestPay(int[] m, int[] e) {
        long free = 0, late = 0;
        for (int i = 0; i < m.length; i++) {
            long nfree = Math.max(Math.max(free, late), free + m[i]);
            long nlate = Math.max(free, late) + e[i];
            free = nfree; late = nlate;  // viz: day
        }
        return Math.max(free, late);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] m = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) m[i] = in.nextInt();
        for (int i = 0; i < n; i++) e[i] = in.nextInt();
        System.out.println(bestPay(m, e));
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
