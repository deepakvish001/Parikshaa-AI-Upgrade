import java.io.*;
import java.util.*;

public class Main {
    // Return the number of different strings that can be left, modulo 10^9 + 7.
    static long countNecklaces(String s) {
        final long MOD = 1000000007L;
        int n = s.length();
        int[] state = new int[n + 1];
        int[] parent = new int[n + 1];
        int[] letter = new int[n + 1];
        int[] child = new int[(n + 1) * 26];
        letter[0] = -1;
        int at = 0, used = 1;
        for (int i = 0; i < n; i++) {
            int c = s.charAt(i) - 'a';
            if (letter[at] == c) {
                at = parent[at];
            } else {
                if (child[at * 26 + c] == 0) {
                    parent[used] = at;
                    letter[used] = c;
                    child[at * 26 + c] = used++;
                }
                at = child[at * 26 + c];
            }
            state[i + 1] = at;
        }
        long[] total = new long[used];
        long[] stored = new long[used * 26];
        long ways = 0;
        for (int i = n; i >= 0; i--) {
            int node = state[i];
            ways = (total[node] + (node == state[n] ? 1 : 0)) % MOD;  // viz: here
            if (i > 0) {
                int before = state[i - 1], key = before * 26 + (s.charAt(i - 1) - 'a');
                total[before] = (total[before] + ways - stored[key] + MOD) % MOD;
                stored[key] = ways;
            }
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(countNecklaces(s));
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
