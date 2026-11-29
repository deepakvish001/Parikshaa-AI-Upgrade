import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int d = in.nextInt();
        int m = in.nextInt();
        int y = in.nextInt();                                          // viz: read
        boolean leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;   // viz: leap
        int maxDay = 0;
        switch (m) {
            case 1: case 3: case 5: case 7: case 8: case 10: case 12:
                maxDay = 31;                                           // viz: len
                break;
            case 4: case 6: case 9: case 11:
                maxDay = 30;
                break;
            case 2:
                maxDay = leap ? 29 : 28;
                break;
        }
        if (d < maxDay) {
            d = d + 1;
        } else {
            d = 1;
            if (m == 12) {
                m = 1;
                y = y + 1;                                             // viz: roll
            } else {
                m = m + 1;
            }
        }
        System.out.println(d + " " + m + " " + y);                     // viz: print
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
