import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] runs = new int[n];
        for (int i = 0; i < n; i++) runs[i] = in.nextInt();
        long total = 0;
        for (int i = 0; i < n; i++) total += runs[i];
        System.out.println("total " + total);
        // How many matches scored at least the average? Compare runs[i] * n with total (no decimals needed).
        int atLeast = 0;
        for (int i = 0; i < n; i++)
            if ((long) runs[i] * n >= total) atLeast++;
        System.out.println("at or above average " + atLeast);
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
}
