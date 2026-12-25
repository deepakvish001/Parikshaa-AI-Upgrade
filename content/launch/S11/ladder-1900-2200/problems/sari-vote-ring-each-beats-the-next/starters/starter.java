import java.io.*;
import java.util.*;

public class Main {

    // beat[i][j] == '1' means sari i+1 beat sari j+1. Return the ring (1-based) or an empty array.
    static int[] winningRing(int n, char[][] beat) {
        // TODO: your code here
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[][] beat = new char[n][];
        for (int i = 0; i < n; i++) beat[i] = in.next().toCharArray();
        // solve and print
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
