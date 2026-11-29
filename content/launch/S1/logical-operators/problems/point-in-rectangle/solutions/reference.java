import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int x1 = in.nextInt();
        int y1 = in.nextInt();
        int x2 = in.nextInt();
        int y2 = in.nextInt();
        int px = in.nextInt();
        int py = in.nextInt();                                    // viz: read
        boolean inX = x1 <= px && px <= x2;                       // viz: in-x
        boolean inY = y1 <= py && py <= y2;                       // viz: in-y
        String ans;
        if (!(inX && inY)) {
            ans = "OUTSIDE";
        } else {
            boolean onSide = px == x1 || px == x2 || py == y1 || py == y2;   // viz: side
            if (onSide) {
                ans = "BORDER";
            } else {
                ans = "INSIDE";                                   // viz: pick
            }
        }
        System.out.println(ans);                                  // viz: print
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
