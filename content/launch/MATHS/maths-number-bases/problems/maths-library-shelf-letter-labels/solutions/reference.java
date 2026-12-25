import java.io.*;
import java.util.*;

public class Main {
    // Return the label d places after s, or "NONE".
    static String moveLabel(int k, String s, long d) {
        long place = 0;
        for (char ch : s.toCharArray()) {
            place = place * k + (ch - 'A') + 1;  // viz: read
        }
        place += d;
        if (place < 1) return "NONE";
        StringBuilder out = new StringBuilder();
        while (place > 0) {
            place -= 1;
            out.append((char) ('A' + place % k));  // viz: write
            place /= k;
        }
        return out.reverse().toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder all = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            String s = in.next();
            long d = in.nextLong();
            all.append(moveLabel(k, s, d)).append('\n');
        }
        System.out.print(all);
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
