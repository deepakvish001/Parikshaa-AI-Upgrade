import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] r = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();   // our raiders
        for (int i = 0; i < n; i++) d[i] = in.nextInt();   // their defenders
        int wins = 0;
        // TODO: the most matches our raiders can win
        System.out.println(wins);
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
