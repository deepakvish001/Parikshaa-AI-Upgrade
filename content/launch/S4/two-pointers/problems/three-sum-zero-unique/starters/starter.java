import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] d = new long[n];   // d[0..n-1], the change of each day
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        int count = 0;
        StringBuilder lines = new StringBuilder();   // one "x y z" line per triplet
        // TODO: add every different triplet x <= y <= z with x + y + z = 0, in sorted order
        System.out.print(count + "\n" + lines);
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
