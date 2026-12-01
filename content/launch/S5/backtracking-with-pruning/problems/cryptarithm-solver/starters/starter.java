import java.io.*;
import java.util.*;

public class Main {
    static int[][] cols;          // cols[c]: the addend letters (0..25) in column c, counted from the right
    static int[] resultCol;       // resultCol[c]: the result letter in column c
    static int[] val = new int[26];  // digit of each letter, -1 while unknown
    static boolean[] used = new boolean[10], lead = new boolean[26];
    static int[] letters;         // the letters of the puzzle in alphabetical order
    static long cnt;
    static String best;

    // Work on column col (0 = the rightmost): give digits to its addend letters from index k on,
    // then check its result letter and move on with the carry. At the end count a solution if carry is 0.
    static void solveColumn(int col, int k, int colSum, int carry) {
        // TODO: your code here
    }

    // Return the number of solutions; best gets the smallest digit string (letters in alphabetical order).
    static long solvePuzzle(String puzzle) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
