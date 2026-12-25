import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 998244353;

    static void put(HashMap<Long, Integer> map, long key, int value) {
        map.merge(key, value, (a, b) -> (a + b) % MOD);
    }

    // Return the number of ways modulo 998244353.
    static int countRings(int h, int w, int k, String[] floor) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
