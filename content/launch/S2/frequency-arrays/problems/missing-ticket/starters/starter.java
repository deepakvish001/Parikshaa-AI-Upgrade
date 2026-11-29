import java.io.*;
import java.util.*;

public class Main {
    // tickets holds n - 1 different numbers from 1 to n. Return the one that is missing.
    static long findMissing(int n, int[] tickets) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] tickets = new int[n - 1];
        for (int i = 0; i < n - 1; i++) tickets[i] = in.nextInt();
        System.out.println(findMissing(n, tickets));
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
