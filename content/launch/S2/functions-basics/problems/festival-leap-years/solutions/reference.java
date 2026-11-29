import java.io.*;
import java.util.*;

public class Main {
    // Divisible by 4, except centuries, except multiples of 400.
    static boolean isLeap(int y) {
        boolean by4 = y % 4 == 0;      // viz: four
        boolean by100 = y % 100 == 0;  // viz: hundred
        boolean by400 = y % 400 == 0;  // viz: four-hundred
        return (by4 && !by100) || by400;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int y = in.nextInt();
            if (isLeap(y)) {
                out.append("YES\n");  // viz: yes
            } else {
                out.append("NO\n");   // viz: no
            }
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
