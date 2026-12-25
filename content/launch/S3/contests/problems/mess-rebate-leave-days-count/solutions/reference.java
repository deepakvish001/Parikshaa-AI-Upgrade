import java.io.*;
import java.util.*;

public class Main {
    // days holds 'P', 'A' and 'H'; k is the shortest paid leave.
    static int rebateDays(String days, int k) {
        int total = 0, run = 0;
        for (int i = 0; i <= days.length(); i++) {
            char ch = i < days.length() ? days.charAt(i) : 'P';
            if (ch == 'A') {
                run++;  // viz: away
            } else if (ch == 'P') {
                if (run >= k) total += run;  // viz: paid
                run = 0;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        System.out.println(rebateDays(in.next(), k));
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
