import java.io.*;
import java.util.*;

public class Main {
    // s holds only 'O' and 'I'. Return the number of believable blocks.
    static long cleanStretches(String s) {
        int n = s.length();
        int level = n + 3;
        long[] strict = new long[2 * n + 8];
        long[] loose = new long[2 * n + 8];
        strict[level] = 1;
        loose[level] = 1;
        long total = 0;
        for (int i = 0; i < n; i++) {
            level += s.charAt(i) == 'O' ? 1 : -1;
            strict[level + 1] = 0;
            loose[level + 3] = 0;
            total += strict[level] + strict[level - 2] + loose[level + 2];  // viz: step
            strict[level]++;
            loose[level]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(cleanStretches(s));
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
