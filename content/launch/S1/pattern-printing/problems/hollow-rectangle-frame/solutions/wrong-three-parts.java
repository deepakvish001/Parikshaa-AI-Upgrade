import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        // top row, middle rows, bottom row as 3 separate parts: breaks when r = 1 or c = 1
        for (int j = 1; j <= c; j++) System.out.print('*');
        System.out.println();
        for (int i = 2; i <= r - 1; i++) {
            System.out.print('*');
            for (int j = 1; j <= c - 2; j++) System.out.print(' ');
            System.out.println('*');
        }
        for (int j = 1; j <= c; j++) System.out.print('*');
        System.out.println();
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
