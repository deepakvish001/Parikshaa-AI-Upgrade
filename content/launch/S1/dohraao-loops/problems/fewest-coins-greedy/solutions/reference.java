import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int a = in.nextInt();                     // viz: read
        int count = 0;
        for (int k = 1; k <= 10; k++) {
            int d;
            switch (k) {
                case 1: d = 2000; break;
                case 2: d = 500; break;
                case 3: d = 200; break;
                case 4: d = 100; break;
                case 5: d = 50; break;
                case 6: d = 20; break;
                case 7: d = 10; break;
                case 8: d = 5; break;
                case 9: d = 2; break;
                default: d = 1; break;
            }
            count += a / d;
            a = a % d;                            // viz: take
        }
        System.out.println(count);                // viz: print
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
