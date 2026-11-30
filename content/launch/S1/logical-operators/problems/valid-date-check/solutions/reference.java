import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int d = in.nextInt();
        int m = in.nextInt();
        int y = in.nextInt();                                          // viz: read
        boolean leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;   // viz: leap
        boolean long31 = m == 1 || m == 3 || m == 5 || m == 7 || m == 8 || m == 10 || m == 12;
        boolean short30 = m == 4 || m == 6 || m == 9 || m == 11;       // viz: month
        String ans;
        if (m < 1 || m > 12) {
            ans = "INVALID";
        } else {
            int maxDay = 28;
            if (long31) {
                maxDay = 31;
            }
            if (short30) {
                maxDay = 30;
            }
            if (m == 2 && leap) {
                maxDay = 29;                                           // viz: feb
            }
            if (d <= maxDay) {                                         // viz: day
                ans = "VALID";
            } else {
                ans = "INVALID";
            }
        }
        System.out.println(ans);                                       // viz: print
    }
}


// Reads numbers and words from the input. You do not need to change it.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st = new StringTokenizer("");

    String next() {
        try {
            while (!st.hasMoreTokens()) {
                String line = br.readLine();
                if (line == null) return null;
                st = new StringTokenizer(line);
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return st.nextToken();
    }

    // The rest of the current line (or the next line, if this one is used up).
    String nextLine() {
        try {
            if (st.hasMoreTokens()) {
                String rest = st.nextToken("\n").trim();
                st = new StringTokenizer("");
                return rest;
            }
            return br.readLine();
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    int nextInt() { return Integer.parseInt(next()); }
    long nextLong() { return Long.parseLong(next()); }
    double nextDouble() { return Double.parseDouble(next()); }
}
