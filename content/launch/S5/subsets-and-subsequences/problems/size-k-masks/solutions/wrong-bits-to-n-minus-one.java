import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop stops at n - 2 ("indexes go to n - 1, so stop before it"),
    // so bit n - 1, the last student, is never counted. Teams with the last student
    // look one person smaller: some real teams are dropped and some too-big ones are printed.
    static int countBits(int mask, int n) {
        int ones = 0;
        for (int i = 0; i < n - 1; i++)
            if (((mask >> i) & 1) == 1) ones++;
        return ones;
    }

    static String teamLine(int mask, String[] names) {
        StringBuilder line = new StringBuilder();
        line.append(mask);
        for (int i = 0; i < names.length; i++)
            if (((mask >> i) & 1) == 1) line.append(' ').append(names[i]);
        return line.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        String[] names = new String[n];
        for (int i = 0; i < n; i++) names[i] = in.next();
        StringBuilder out = new StringBuilder();
        int teams = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            if (countBits(mask, n) == k) {
                out.append(teamLine(mask, names)).append('\n');
                teams++;
            }
        }
        out.append(teams).append('\n');
        System.out.print(out);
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
