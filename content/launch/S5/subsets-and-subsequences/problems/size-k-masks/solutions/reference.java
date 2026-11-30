import java.io.*;
import java.util.*;

public class Main {
    // How many of the bits 0 .. n - 1 of mask are 1 (how many students are in the team).
    static int countBits(int mask, int n) {
        int ones = 0;
        for (int i = 0; i < n; i++)
            if (((mask >> i) & 1) == 1) ones++;
        return ones;
    }

    // The mask in decimal, then the name of every student whose bit is 1, from bit 0 up.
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
        // Every mask from 0 to 2^n - 1, the full mask included, is one subset of the students.
        for (int mask = 0; mask < (1 << n); mask++) {
            int ones = countBits(mask, n);  // viz: check
            if (ones == k) {
                out.append(teamLine(mask, names)).append('\n');  // viz: team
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
