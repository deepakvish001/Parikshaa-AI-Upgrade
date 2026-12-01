import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] b = new int[n - 2];   // the n - 2 seats on the chart
        for (int i = 0; i < n - 2; i++) b[i] = in.nextInt();
        int p = 0, q = 0;   // TODO: the 2 lost seats, p < q
        System.out.println(p + " " + q);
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
