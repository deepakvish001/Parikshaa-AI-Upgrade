import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        char z = in.next().charAt(0);
        int g = in.nextInt();            // viz: read
        boolean valid = true;
        int base = 0;
        switch (z) {                     // viz: zone
            case 'A': base = 40; break;
            case 'B': base = 60; break;
            case 'C': base = 90; break;
            default: valid = false;
        }
        if (!valid) {
            System.out.println("INVALID");
            return;
        }
        int over = g - 500;
        int steps = 0;
        if (over > 0) {
            steps = (over + 499) / 500;  // viz: steps
        }
        int ans = base + 10 * steps;     // viz: total
        System.out.println(ans);         // viz: print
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
