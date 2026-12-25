import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int d = in.nextInt();
        int p = in.nextInt();
        int late = d - 7;  // viz: a
        if (late < 0) late = 0;
        int fine = late * 3;  // viz: b
        if (fine > p) {
            fine = p;  // viz: c
        }
        System.out.println(fine);  // viz: e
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
