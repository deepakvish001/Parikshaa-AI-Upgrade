import java.io.*;
import java.util.*;

public class Main {
    // Return the number of fair stretches.
    static long quotaStretches(int n, int p, int q, int r, String queue) {
        long[] keys = new long[n + 1];
        long x = 0, y = 0;
        for (int i = 0; i < n; i++) {
            char ch = queue.charAt(i);
            if (ch == 'S') {
                x += q;
                y += r;
            } else if (ch == 'A') x -= p;
            else y -= p;
            keys[i + 1] = x * 40000000L + y;  // viz: match
        }
        Arrays.sort(keys);
        long fair = 0, run = 0;
        for (int i = 1; i <= n; i++) {
            run = keys[i] == keys[i - 1] ? run + 1 : 0;
            fair += run;
        }
        return fair;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt(), q = in.nextInt(), r = in.nextInt();
        String queue = in.next();
        System.out.println(quotaStretches(n, p, q, r, queue));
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
