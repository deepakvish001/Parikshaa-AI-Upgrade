import java.io.*;
import java.util.*;

public class Main {
    // Return n strings, the picture from top to bottom.
    static String[] lampStairs(int n, int m) {
        String[] lines = new String[n];
        int used = 0;
        for (int i = 1; i <= n; i++) {
            char[] line = new char[2 * n - 1];
            for (int j = 0; j < line.length; j++) line[j] = '.';
            for (int j = 0; j < i; j++) {
                int place = i % 2 == 1 ? j : i - 1 - j;
                line[n - i + 2 * place] = (char) ('1' + used % m);
                used++;
            }
            lines[i - 1] = new String(line);  // viz: row
        }
        return lines;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (String line : lampStairs(n, m)) out.append(line).append('\n');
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
