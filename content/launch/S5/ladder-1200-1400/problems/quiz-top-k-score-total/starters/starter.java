import java.io.*;
import java.util.*;

public class Main {
    static class TopBoard {
        int k;
        // TODO: your fields here

        TopBoard(int k) { this.k = k; }

        // A score x is written on the board.
        void add(int x) {
            // TODO: your code here
        }

        // One score equal to x is taken off the board (it is always there).
        void remove(int x) {
            // TODO: your code here
        }

        // Return the sum of the k highest scores on the board (all of them if fewer than k).
        long bestSum() {
            // TODO: your code here
            return 0;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
