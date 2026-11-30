import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int shelf1 = in.nextInt();
        int shelf2 = in.nextInt();
        int shelf3 = in.nextInt();
        int shelf4 = in.nextInt();    // viz: read
        int temp = shelf4;            // viz: save
        shelf4 = shelf3;              // viz: move4
        shelf3 = shelf2;
        shelf2 = shelf1;              // viz: move2
        shelf1 = temp;                // viz: back
        System.out.println(shelf1 + " " + shelf2 + " " + shelf3 + " " + shelf4);   // viz: print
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
