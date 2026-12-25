import java.io.*;
import java.util.*;

public class Main {
    // tune holds the n tunes. Return the serial number of its pattern modulo 1000000007.
    static long patternRank(int n, int[] tune) {
        long mod = 1000000007L;
        java.util.HashMap<Integer, Integer> names = new java.util.HashMap<>();
        int[] code = new int[n];
        int[] before = new int[n];
        for (int i = 0; i < n; i++) {
            before[i] = names.size();
            if (!names.containsKey(tune[i])) names.put(tune[i], names.size() + 1);
            code[i] = names.get(tune[i]);
        }
        long[] ways = new long[n + 1];
        for (int m = 0; m <= n; m++) ways[m] = 1;
        long rank = 1;
        for (int i = n - 1; i >= 0; i--) {
            rank = (rank + (code[i] - 1) * ways[before[i]]) % mod;  // viz: add
            for (int m = 0; m < i; m++) ways[m] = (m * ways[m] + ways[m + 1]) % mod;
        }
        return rank;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] tune = new int[n];
        for (int i = 0; i < n; i++) tune[i] = in.nextInt();
        System.out.println(patternRank(n, tune));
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
