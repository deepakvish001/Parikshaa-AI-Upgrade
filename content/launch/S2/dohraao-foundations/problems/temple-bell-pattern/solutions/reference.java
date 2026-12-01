import java.io.*;
import java.util.*;

public class Main {
    static void ring(int k, StringBuilder line) {
        // Base case: bell 1 is where the priest turns, so it rings only once.
        if (k == 1) {
            line.append(1);  // viz: turn
            return;
        }
        line.append(k).append(' ');  // viz: down
        // Leap of faith: ring(k - 1, line) does the whole walk below bell k.
        ring(k - 1, line);
        line.append(' ').append(k);  // viz: up
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            StringBuilder line = new StringBuilder();  // a fresh line for every test
            ring(n, line);
            out.append(line).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
