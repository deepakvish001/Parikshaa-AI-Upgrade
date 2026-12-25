import java.io.*;
import java.util.*;

public class Main {
    // path[0..n] has '.' and '#'. Return the smallest winning first move, or 0.
    static int shortestWin(int n, int k, String path) {
        int last = 0;
        for (int x = 1; x < n; x++) {
            if (path.charAt(x) == '.' && x - last > k) last = x;  // viz: tile
        }
        return n - last <= k ? n - last : 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        System.out.println(shortestWin(n, k, in.next()));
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
