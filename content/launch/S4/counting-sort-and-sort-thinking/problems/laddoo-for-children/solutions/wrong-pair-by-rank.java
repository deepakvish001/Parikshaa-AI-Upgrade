import java.io.*;
import java.util.*;

public class Main {
    // Bug: after sorting both lists it gives laddoo i to child i and counts the pairs that fit.
    // A laddoo too small for child i is never tried on anybody else, and child i never waits for a
    // bigger laddoo, so tiny laddoos at the front ruin every pair after them.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] h = new long[n], s = new long[m];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        for (int j = 0; j < m; j++) s[j] = in.nextLong();
        Arrays.sort(h);
        Arrays.sort(s);
        int fed = 0;
        for (int i = 0; i < Math.min(n, m); i++)
            if (s[i] >= h[i]) fed++;
        System.out.println(fed);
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
