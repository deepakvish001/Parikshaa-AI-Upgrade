import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next(), p = in.next();
        int r = in.nextInt();
        int[] e = new int[r];   // e[t]: the position (1-based) erased by wipe t + 1
        for (int t = 0; t < r; t++) e[t] = in.nextInt();
        // TODO: print the largest k such that p can still be read after the first k wipes, or -1
        System.out.println(0);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
