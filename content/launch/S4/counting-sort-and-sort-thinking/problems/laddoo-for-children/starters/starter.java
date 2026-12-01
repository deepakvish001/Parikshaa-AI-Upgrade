import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] h = new long[n], s = new long[m];   // hunger levels, laddoo sizes
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        for (int j = 0; j < m; j++) s[j] = in.nextLong();
        int fed = 0;
        // TODO: the largest number of children who can be fed
        System.out.println(fed);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
