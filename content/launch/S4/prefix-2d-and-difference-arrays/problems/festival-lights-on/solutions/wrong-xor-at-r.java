import java.io.*;
import java.util.*;

// Mistake: the XOR version of the difference array, but the second flip goes to d[r] instead
// of d[r + 1]. Bulb r is then flipped back off, so every switch misses its last bulb.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] d = new int[n + 2];
        for (int j = 0; j < m; j++) {
            int l = in.nextInt(), r = in.nextInt();
            d[l] ^= 1;
            d[r] ^= 1;
        }
        int on = 0, run = 0;
        for (int i = 1; i <= n; i++) {
            run ^= d[i];
            on += run;
        }
        System.out.println(on);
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
