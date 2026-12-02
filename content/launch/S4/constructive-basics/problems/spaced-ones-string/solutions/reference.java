import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 1; c <= t; c++) {
            int n = in.nextInt(), k = in.nextInt();  // viz: case
            // k scooters with a gap between each 2 need at least 2k - 1 slots.
            if (k > (n + 1) / 2) {
                out.append("-1\n");  // viz: none
                continue;
            }
            // Fill from the left: scooters in slots 1, 3, 5, ... (0-based 0, 2, 4, ...).
            char[] s = new char[n];
            Arrays.fill(s, '0');
            for (int j = 0; j < k; j++) {
                s[2 * j] = '1';  // viz: place
            }
            out.append(s).append('\n');
        }
        System.out.print(out);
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
