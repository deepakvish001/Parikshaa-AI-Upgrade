import java.io.*;
import java.util.*;

public class Main {
    // Return the number of search trees on n books, modulo 1000000007.
    static int countShapes(int n) {
        final long M = 1000000007L;
        long[] ways = new long[n + 1];
        ways[0] = 1;
        for (int size = 1; size <= n; size++) {
            long total = 0;
            for (int l = 0; l < size; l++) total = (total + ways[l] * ways[size - 1 - l]) % M;
            ways[size] = total;  // viz: size
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countShapes(in.nextInt()));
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
