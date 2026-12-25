import java.io.*;
import java.util.*;

public class Main {
    static int[] tileSize, frameSize;
    static long asked = 0, allowed = 0;

    static int ask(int i, int j) {
        if (++asked > allowed) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return Integer.compare(tileSize[i], frameSize[j]);
    }

    // Return {tile, frame} of the k-th smallest size.
    static int[] kthPair(int n, int k) {
        // TODO: your code here
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        tileSize = new int[n + 1];
        frameSize = new int[n + 1];
        for (int i = 1; i <= n; i++) tileSize[i] = in.nextInt();
        for (int i = 1; i <= n; i++) frameSize[i] = in.nextInt();
        allowed = 30L * n + 100;
        // call kthPair and print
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
