import java.io.*;
import java.util.*;

public class Main {
    // Mistake: mixes up the two costs. The lonely ')' must become '(' (cost b), and the waiting '('
    // must become ')' (cost a); this code charges a for the first group and b for the second.
    static long minRedrawTime(String s, long a, long b) {
        if (s.length() % 2 == 1) return -1;
        long waiting = 0, lonely = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(') waiting++;
            else if (waiting > 0) waiting--;
            else lonely++;
        }
        return a * ((lonely + 1) / 2) + b * ((waiting + 1) / 2);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            String s = in.next();
            out.append(minRedrawTime(s, a, b)).append('\n');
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
