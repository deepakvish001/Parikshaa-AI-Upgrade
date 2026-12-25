import java.io.*;
import java.util.*;

public class Main {
    // Return 1 if Red is ahead, 2 if Blue is ahead, 0 for a tie.
    static int whoLeads(long g1, long s1, long b1, long g2, long s2, long b2) {
        long[] red = {g1, g1 + s1 + b1, s1};
        long[] blue = {g2, g2 + s2 + b2, s2};
        for (int i = 0; i < 3; i++) {
            if (red[i] != blue[i]) return red[i] > blue[i] ? 1 : 2;  // viz: day
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        String[] words = {"TIE", "RED", "BLUE"};
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long g1 = in.nextLong(), s1 = in.nextLong(), b1 = in.nextLong();
            long g2 = in.nextLong(), s2 = in.nextLong(), b2 = in.nextLong();
            out.append(words[whoLeads(g1, s1, b1, g2, s2, b2)]).append('\n');
        }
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
