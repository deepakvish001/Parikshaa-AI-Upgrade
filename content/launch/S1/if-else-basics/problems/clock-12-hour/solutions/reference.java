import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int h = in.nextInt();
        int m = in.nextInt();                   // viz: read
        int h12 = h % 12;                       // viz: h12
        if (h12 == 0) {
            h12 = 12;
        }
        String part;
        if (h < 12) {
            part = "AM";
        } else {
            part = "PM";                        // viz: part
        }
        String hh = "" + h12;
        if (h12 < 10) {
            hh = "0" + hh;                      // viz: hh
        }
        String mm = "" + m;
        if (m < 10) {
            mm = "0" + mm;                      // viz: mm
        }
        System.out.println(hh + ":" + mm + " " + part);   // viz: print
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
